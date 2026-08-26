import React, { useEffect, useRef, useState, useCallback } from "react";

/**
 * Intelligent aspect-ratio cover renderer
 * Draws the image onto canvas using object-fit: cover math.
 */
function drawImageCover(ctx, img, canvasWidth, canvasHeight) {
  if (!img || !img.naturalWidth || !img.naturalHeight) return;

  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = canvasWidth / canvasHeight;

  let renderWidth, renderHeight, offsetX, offsetY;

  if (canvasRatio > imgRatio) {
    // Canvas is wider than image aspect ratio -> fit width, crop top/bottom
    renderWidth = canvasWidth;
    renderHeight = canvasWidth / imgRatio;
    offsetX = 0;
    offsetY = (canvasHeight - renderHeight) / 2;
  } else {
    // Canvas is taller than image aspect ratio -> fit height, crop left/right
    renderHeight = canvasHeight;
    renderWidth = canvasHeight * imgRatio;
    offsetX = (canvasWidth - renderWidth) / 2;
    offsetY = 0;
  }

  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  ctx.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);
}

/**
 * ScrollFrameAnimation
 *
 * Sticky scroll-driven canvas frame animation engine.
 */
export default function ScrollFrameAnimation({
  frameCount = 240,
  framePath = "/frames/ezgif-frame-",
  frameExtension = "jpg",
  framePadding = 3,
  scrollHeight = "300vh",
  smoothing = true,
  smoothingStrength = 0.2,

  className = "",
  children,
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  // Cached frame images: array of HTMLImageElement
  const framesCacheRef = useRef([]);
  const loadedCountRef = useRef(0);

  // Animation & state refs
  const targetFrameRef = useRef(1);
  const currentFrameRef = useRef(1);
  const lastDrawnFrameRef = useRef(null);
  const isRafRunningRef = useRef(false);
  const isMountedRef = useRef(true);

  const [scrollProgress, setScrollProgress] = useState(0);

  // Helper to format frame source URL
  const getFrameUrl = useCallback(
    (index) => {
      const padded = String(index).padStart(framePadding, "0");

      return `${import.meta.env.BASE_URL}${framePath}${padded}.${frameExtension}`;
    },
    [framePath, framePadding, frameExtension],
  );

  // Find nearest loaded frame if current frame is still loading
  const findNearestLoadedFrame = useCallback(
    (index) => {
      const cache = framesCacheRef.current;
      if (
        cache[index] &&
        cache[index].complete &&
        cache[index].naturalWidth > 0
      ) {
        return cache[index];
      }

      let nearest = null;
      let minDistance = Infinity;

      for (let i = 1; i <= frameCount; i++) {
        if (cache[i] && cache[i].complete && cache[i].naturalWidth > 0) {
          const dist = Math.abs(i - index);
          if (dist < minDistance) {
            minDistance = dist;
            nearest = cache[i];
          }
        }
      }
      return nearest;
    },
    [frameCount],
  );

  // Draw frame to canvas
  const drawFrame = useCallback(
    (frameIndex) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const boundedIndex = Math.max(
        1,
        Math.min(frameCount, Math.round(frameIndex)),
      );
      const img = findNearestLoadedFrame(boundedIndex);

      if (img && img.complete && img.naturalWidth > 0) {
        drawImageCover(ctx, img, canvas.width, canvas.height);
        lastDrawnFrameRef.current = boundedIndex;
      }
    },
    [frameCount, findNearestLoadedFrame],
  );

  // Update canvas backing resolution based on viewport size & DPR
  const updateCanvasDimensions = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const width = canvas.clientWidth || window.innerWidth;
    const height = canvas.clientHeight || window.innerHeight;
    if (width === 0 || height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const targetWidth = Math.round(width * dpr);
    const targetHeight = Math.round(height * dpr);

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;

      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
      }

      drawFrame(currentFrameRef.current);
    }
  }, [drawFrame]);

  // RequestAnimationFrame tick for smooth interpolation
  const animationTick = useCallback(() => {
    if (!isMountedRef.current) return;

    const target = targetFrameRef.current;
    const current = currentFrameRef.current;
    const diff = target - current;

    if (smoothing && Math.abs(diff) > 0.02) {
      currentFrameRef.current = current + diff * smoothingStrength;
      drawFrame(currentFrameRef.current);
      requestAnimationFrame(animationTick);
    } else {
      currentFrameRef.current = target;
      drawFrame(target);
      isRafRunningRef.current = false;
    }
  }, [smoothing, smoothingStrength, drawFrame]);

  // Scroll handler
  const handleScroll = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const windowHeight =
      window.innerHeight || document.documentElement.clientHeight;
    const totalDistance = rect.height - windowHeight;

    if (totalDistance <= 0) return;

    const scrolled = -rect.top;
    const progress = Math.max(0, Math.min(1, scrolled / totalDistance));

    setScrollProgress(progress);

    const newTarget = Math.min(
      frameCount,
      Math.max(1, Math.floor(progress * (frameCount - 1)) + 1),
    );
    targetFrameRef.current = newTarget;

    if (!isRafRunningRef.current) {
      isRafRunningRef.current = true;
      requestAnimationFrame(animationTick);
    }
  }, [frameCount, animationTick]);

  // Preload frames progressively
  useEffect(() => {
    isMountedRef.current = true;
    framesCacheRef.current = new Array(frameCount + 1);

    // Initial canvas sizing
    updateCanvasDimensions();

    // 1. Priority 1: Frame 1 loaded immediately
    const img1 = new Image();
    img1.src = getFrameUrl(1);
    img1.onload = () => {
      if (!isMountedRef.current) return;
      framesCacheRef.current[1] = img1;
      loadedCountRef.current += 1;
      updateCanvasDimensions();
      drawFrame(1);

      // 2. Priority 1 burst: frames 2 to 6
      for (let i = 2; i <= Math.min(frameCount, 6); i++) {
        const img = new Image();
        img.src = getFrameUrl(i);
        img.onload = () => {
          if (!isMountedRef.current) return;
          framesCacheRef.current[i] = img;
          loadedCountRef.current += 1;
        };
      }

      // 3. Priority 2: Batch preload remaining frames in background
      let nextIndex = 7;
      const batchSize = 6;

      const loadNextBatch = () => {
        if (!isMountedRef.current || nextIndex > frameCount) return;

        const end = Math.min(frameCount, nextIndex + batchSize - 1);
        for (let i = nextIndex; i <= end; i++) {
          const img = new Image();
          img.src = getFrameUrl(i);
          img.onload = () => {
            if (!isMountedRef.current) return;
            framesCacheRef.current[i] = img;
            loadedCountRef.current += 1;
          };
        }
        nextIndex = end + 1;

        if (nextIndex <= frameCount) {
          if (window.requestIdleCallback) {
            window.requestIdleCallback(loadNextBatch, { timeout: 150 });
          } else {
            setTimeout(loadNextBatch, 40);
          }
        }
      };

      if (window.requestIdleCallback) {
        window.requestIdleCallback(loadNextBatch, { timeout: 150 });
      } else {
        setTimeout(loadNextBatch, 40);
      }
    };

    // Attach listeners
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateCanvasDimensions, {
      passive: true,
    });
    window.addEventListener("orientationchange", updateCanvasDimensions, {
      passive: true,
    });

    return () => {
      isMountedRef.current = false;
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateCanvasDimensions);
      window.removeEventListener("orientationchange", updateCanvasDimensions);
    };
  }, [
    frameCount,
    getFrameUrl,
    updateCanvasDimensions,
    drawFrame,
    handleScroll,
  ]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${className}`}
      style={{ height: scrollHeight }}
    >
      {/* Pinned Sticky Hero Viewport */}
      <div className="sticky top-0 left-0 w-full h-[100svh] min-h-[100svh] overflow-hidden flex items-center bg-espresso">
        {/* Canvas Background */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover z-0 "
        />

        {/* Ambient Gradient Overlays for High Contrast Text Legibility */}
        {/* <div className="absolute inset-0 bg-gradient-to-r from-espresso/45 via-espresso/55 to-espresso/20 pointer-events-none z-[1]" /> */}
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/45 via-espresso/20 to-transparent pointer-events-none z-[1]" />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/45 via-transparent to-espresso/30 pointer-events-none z-[1]" />

        {/* Hero Foreground Content */}
        {children}

        {/* Scroll Indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 text-cream/60 pointer-events-none transition-opacity duration-300"
          style={{ opacity: scrollProgress > 0.05 ? 0 : 1 }}
        >
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <span className="w-px h-10 bg-cream/40 animate-pulse" />
        </div>
      </div>
    </div>
  );
}
