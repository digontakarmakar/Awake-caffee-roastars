import { useEffect, useMemo, useRef, useState } from "react";

import { AnimatePresence, motion } from "framer-motion";

import { ChevronLeft, ChevronRight, X } from "lucide-react";

import { menuItems } from "./menuData";

/* ============================================================
   SETTINGS
============================================================ */

const CATEGORIES = ["Coffee", "Cold Drinks", "Pastries", "Breakfast"];

const RING_ITEM_COUNT = 28;

const AUTOPLAY_DELAY = 2400;

/* ============================================================
   COMPONENT
============================================================ */

export default function DessertBreakfast3DRing() {
  /* ==========================================================
     STATE
  ========================================================== */

  const [category, setCategory] = useState("Pastries");

  const [activeIndex, setActiveIndex] = useState(0);

  const [viewerOpen, setViewerOpen] = useState(false);

  const [sectionVisible, setSectionVisible] = useState(false);

  const [autoplayPaused, setAutoplayPaused] = useState(false);

  const [isDragging, setIsDragging] = useState(false);

  const [screenWidth, setScreenWidth] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1280,
  );

  /* ==========================================================
     REFS
  ========================================================== */

  const sectionRef = useRef(null);

  const autoplayRef = useRef(null);

  const pointerStartX = useRef(0);
  const pointerStartY = useRef(0);

  const didDrag = useRef(false);

  /* ==========================================================
     FILTER MENU ITEMS
  ========================================================== */

  const items = useMemo(() => {
    return menuItems.filter((item) => item.category === category);
  }, [category]);

  /* ==========================================================
     ACTIVE ITEM
  ========================================================== */

  const activeItem = items[activeIndex] || items[0];

  /* ==========================================================
     RESPONSIVE SCREEN WIDTH
  ========================================================== */

  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  /* ==========================================================
     INTERSECTION OBSERVER

     Autoplay starts when the section becomes visible.
  ========================================================== */

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setSectionVisible(entry.isIntersecting);
      },
      {
        threshold: 0.25,
      },
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
    };
  }, []);

  /* ==========================================================
     AUTOPLAY

     Starts when:
     - section is visible
     - autoplay isn't paused
     - user isn't dragging
     - more than one item exists
  ========================================================== */

  useEffect(() => {
    clearInterval(autoplayRef.current);

    if (!sectionVisible || autoplayPaused || isDragging || items.length <= 1) {
      return;
    }

    autoplayRef.current = setInterval(() => {
      setActiveIndex((current) => (current + 1) % items.length);
    }, AUTOPLAY_DELAY);

    return () => {
      clearInterval(autoplayRef.current);
    };
  }, [sectionVisible, autoplayPaused, isDragging, items.length]);

  /* ==========================================================
     CATEGORY CHANGE
  ========================================================== */

  const changeCategory = (newCategory) => {
    setCategory(newCategory);

    setActiveIndex(0);

    /*
     * Start automatic rotation again
     * when switching category.
     */
    setAutoplayPaused(false);

    setViewerOpen(false);
  };

  /* ==========================================================
     NEXT ITEM

     Manual navigation pauses autoplay.
  ========================================================== */

  const nextItem = () => {
    if (items.length <= 1) return;

    setAutoplayPaused(true);

    setActiveIndex((current) => (current + 1) % items.length);
  };

  /* ==========================================================
     PREVIOUS ITEM

     Manual navigation pauses autoplay.
  ========================================================== */

  const previousItem = () => {
    if (items.length <= 1) return;

    setAutoplayPaused(true);

    setActiveIndex((current) => (current - 1 + items.length) % items.length);
  };

  /* ==========================================================
     SELECT ITEM

     Clicking an item pauses autoplay.
  ========================================================== */

  const selectItem = (index) => {
    if (didDrag.current) return;

    setAutoplayPaused(true);

    setActiveIndex(index);
  };

  /* ==========================================================
     OPEN VIEWER

     Opening fullscreen also pauses autoplay.
  ========================================================== */

  const openViewer = () => {
    setAutoplayPaused(true);

    setViewerOpen(true);
  };

  /* ==========================================================
     CLOSE VIEWER

     X button OR outside click restarts autoplay.
  ========================================================== */

  const closeViewer = () => {
    setViewerOpen(false);

    /*
     * Restart autoplay.
     */
    setAutoplayPaused(false);
  };

  /* ==========================================================
     POINTER DOWN
  ========================================================== */

  const handlePointerDown = (event) => {
    /*
     * Don't initiate dragging when
     * touching an interactive button.
     */
    if (event.target.closest("button")) {
      return;
    }

    pointerStartX.current = event.clientX;

    pointerStartY.current = event.clientY;

    didDrag.current = false;

    setIsDragging(true);

    /*
     * Pause autoplay while user is
     * interacting with the gallery.
     */
    setAutoplayPaused(true);
  };

  /* ==========================================================
     POINTER MOVE
  ========================================================== */

  const handlePointerMove = (event) => {
    if (!isDragging) return;

    const deltaX = event.clientX - pointerStartX.current;

    const deltaY = event.clientY - pointerStartY.current;

    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      if (Math.abs(deltaX) > 10) {
        didDrag.current = true;
      }
    }
  };

  /* ==========================================================
     POINTER UP
  ========================================================== */

  const handlePointerUp = (event) => {
    if (!isDragging) return;

    const deltaX = event.clientX - pointerStartX.current;

    setIsDragging(false);

    /*
     * Swipe left/right.
     */
    if (Math.abs(deltaX) > 55) {
      if (deltaX < 0) {
        setActiveIndex((current) => (current + 1) % items.length);
      } else {
        setActiveIndex(
          (current) => (current - 1 + items.length) % items.length,
        );
      }
    }

    /*
     * Keep autoplay paused after
     * manual interaction.
     */
    setAutoplayPaused(true);

    /*
     * Prevent accidental click.
     */
    setTimeout(() => {
      didDrag.current = false;
    }, 100);

    event.currentTarget.releasePointerCapture?.(event.pointerId);
  };

  /* ==========================================================
     POINTER CANCEL
  ========================================================== */

  const handlePointerCancel = (event) => {
    setIsDragging(false);

    setAutoplayPaused(true);

    event.currentTarget.releasePointerCapture?.(event.pointerId);
  };

  /* ==========================================================
     RESPONSIVE DIMENSIONS
  ========================================================== */

  const getSettings = () => {
    /*
     * Large desktop
     */
    if (screenWidth >= 1440) {
      return {
        width: 1260,
        height: 610,

        radiusX: 550,
        radiusY: 185,

        thumbnailWidth: 42,
        thumbnailHeight: 68,

        centerWidth: 285,
        centerHeight: 370,
      };
    }

    /*
     * Desktop
     */
    if (screenWidth >= 1200) {
      return {
        width: 1080,
        height: 570,

        radiusX: 475,
        radiusY: 175,

        thumbnailWidth: 39,
        thumbnailHeight: 64,

        centerWidth: 265,
        centerHeight: 345,
      };
    }

    /*
     * Small desktop / tablet
     */
    if (screenWidth >= 900) {
      return {
        width: 900,
        height: 530,

        radiusX: 395,
        radiusY: 160,

        thumbnailWidth: 35,
        thumbnailHeight: 58,

        centerWidth: 235,
        centerHeight: 310,
      };
    }

    /*
     * Tablet
     */
    if (screenWidth >= 640) {
      return {
        width: 680,
        height: 490,

        radiusX: 300,
        radiusY: 140,

        thumbnailWidth: 31,
        thumbnailHeight: 53,

        centerWidth: 210,
        centerHeight: 280,
      };
    }

    /*
     * Mobile
     */
    return {
      width: 390,
      height: 420,

      radiusX: 178,
      radiusY: 105,

      thumbnailWidth: 26,
      thumbnailHeight: 44,

      centerWidth: 160,
      centerHeight: 215,
    };
  };

  const settings = getSettings();

  /* ==========================================================
     BUILD RING

     The center item is kept separate.
     The remaining images form the ring.
  ========================================================== */

  const ringItems = useMemo(() => {
    if (!items.length) {
      return [];
    }

    const result = [];

    for (let i = 0; i < RING_ITEM_COUNT; i++) {
      /*
       * Full circular angle.
       */
      const angle = (i / RING_ITEM_COUNT) * Math.PI * 2 - Math.PI / 2;

      /*
       * Shift the ring according
       * to the selected item.
       */
      const activeOffset =
        (activeIndex / Math.max(items.length, 1)) * Math.PI * 2;

      const adjustedAngle = angle - activeOffset;

      /*
       * Ellipse coordinates.
       */
      const x = Math.cos(adjustedAngle) * settings.radiusX;

      const y = Math.sin(adjustedAngle) * settings.radiusY;

      /*
       * Depth.

       * Front:
       * 1
       *
       * Back:
       * 0
       */
      const depth = (Math.sin(adjustedAngle) + 1) / 2;

      /*
       * Front = larger.
       * Back = smaller.
       */
      const scale = 0.45 + depth * 0.55;

      /*
       * Front = clear.
       * Back = faded.
       */
      const opacity = 0.18 + depth * 0.82;

      /*
       * Back images are slightly blurred.
       */
      const blur = (1 - depth) * 1.1;

      /*
       * Give thumbnails a subtle
       * tangent rotation.
       */
      const rotation = Math.cos(adjustedAngle) * 18;

      /*
       * Pick actual product.
       */
      const sourceIndex = i % items.length;

      /*
       * Don't display the active item
       * directly underneath the center.
       */
      const isFront =
        Math.abs(Math.sin(adjustedAngle)) < 0.13 &&
        Math.cos(adjustedAngle) < -0.94;

      if (sourceIndex === activeIndex && isFront) {
        continue;
      }

      result.push({
        id: `${category}-${i}-${sourceIndex}`,

        item: items[sourceIndex],

        sourceIndex,

        x,
        y,

        depth,

        scale,

        opacity,

        blur,

        rotation,
      });
    }

    return result;
  }, [items, activeIndex, category, settings.radiusX, settings.radiusY]);

  /* ==========================================================
     EMPTY STATE
  ========================================================== */

  if (!activeItem) {
    return null;
  }

  /* ==========================================================
     RENDER
  ========================================================== */

  return (
    <>
      {/* ========================================================
          SECTION
      ========================================================= */}

      <section
        ref={sectionRef}
        id="dessert-breakfast-gallery"
        className="
          relative
          overflow-hidden
          bg-cream
          py-20
          sm:py-24
        "
      >
        <div
          className="
            mx-auto
            w-full
            px-4
            sm:px-6
            lg:px-8
          "
        >
          {/* ==================================================
              HEADER
          ================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.25,
            }}
            transition={{
              duration: 0.7,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="
              mx-auto
              max-w-2xl
              text-center
            "
          >
            <p
              className="
                text-xs
                font-semibold
                uppercase
                tracking-[0.35em]
                text-caramel
              "
            >
              From Our Kitchen
            </p>

            <h2
              className="
                mt-3
                font-heading
                text-4xl
                font-bold
                leading-tight
                text-espresso
                sm:text-5xl
              "
            >
              Made to be savored.
            </h2>

            <p
              className="
                mx-auto
                mt-4
                max-w-xl
                text-sm
                leading-7
                text-espresso/60
                sm:text-base
              "
            >
              Explore our freshly baked pastries and all-day breakfast
              favorites.
            </p>
          </motion.div>

          {/* ==================================================
              CATEGORY SWITCH
          ================================================== */}

          <div className="mt-8 flex justify-center">
            <div
              className="
                inline-flex
                rounded-full
                border
                border-beige/70
                bg-white/80
                p-1.5
                shadow-sm
              "
            >
              {CATEGORIES.map((itemCategory) => {
                const isActive = category === itemCategory;

                return (
                  <button
                    key={itemCategory}
                    type="button"
                    onClick={() => changeCategory(itemCategory)}
                    className="
                        relative
                        min-w-[115px]
                        rounded-full
                        px-5
                        py-2.5
                        text-xs
                        font-semibold
                        sm:min-w-[140px]
                        sm:text-sm
                      "
                  >
                    {isActive && (
                      <motion.span
                        layoutId="dessert-category"
                        className="
                            absolute
                            inset-0
                            rounded-full
                            bg-espresso
                          "
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 28,
                        }}
                      />
                    )}

                    <span
                      className={`
                          relative
                          z-10
                          ${isActive ? "text-cream" : "text-espresso/60"}
                        `}
                    >
                      {itemCategory}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ==================================================
              GALLERY
          ================================================== */}

          <div
            className="
              relative
              mx-auto
              mt-8
              flex
              items-center
              justify-center
              overflow-visible
            "
            style={{
              width: "100%",
              maxWidth: settings.width,
              height: settings.height,
              touchAction: "pan-y",
              cursor: isDragging ? "grabbing" : "grab",
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
          >
            {/* ==================================================
                SOFT LIGHT BEHIND CENTER
            ================================================== */}

            <div
              className="
                pointer-events-none
                absolute
                left-1/2
                top-1/2
                -translate-x-1/2
                -translate-y-1/2
                rounded-full
                bg-caramel/[0.07]
                blur-[100px]
              "
              style={{
                width: settings.centerWidth * 1.65,

                height: settings.centerWidth * 1.65,
              }}
            />

            {/* ==================================================
                ELLIPSE GUIDE
            ================================================== */}

            <div
              className="
                pointer-events-none
                absolute
                left-1/2
                top-1/2
                -translate-x-1/2
                -translate-y-1/2
                rounded-[50%]
                border
                border-espresso/[0.035]
              "
              style={{
                width: settings.radiusX * 2,

                height: settings.radiusY * 2,
              }}
            />

            {/* ==================================================
                RING THUMBNAILS
            ================================================== */}

            <div
              className="
                pointer-events-none
                absolute
                inset-0
              "
            >
              {ringItems.map((ringItem) => (
                <motion.button
                  key={ringItem.id}
                  type="button"
                  initial={{
                    opacity: 0,
                    scale: 0.3,
                  }}
                  animate={{
                    x: ringItem.x,

                    y: ringItem.y,

                    opacity: ringItem.opacity,

                    scale: ringItem.scale,

                    rotate: ringItem.rotation,
                  }}
                  transition={{
                    duration: 0.75,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onPointerDown={(event) => {
                    /*
                     * Prevent the outer drag
                     * handler from receiving
                     * this pointer event.
                     */
                    event.stopPropagation();

                    /*
                     * Clicking an item pauses
                     * autoplay.
                     */
                    setAutoplayPaused(true);
                  }}
                  onClick={(event) => {
                    event.stopPropagation();

                    selectItem(ringItem.sourceIndex);
                  }}
                  aria-label="Select menu item"
                  className="
                      pointer-events-auto
                      absolute
                      left-1/2
                      top-1/2
                      -translate-x-1/2
                      -translate-y-1/2
                      overflow-hidden
                      rounded-[3px]
                      border
                      border-white/50
                      bg-white
                      shadow-[0_7px_20px_rgba(43,29,23,0.14)]
                      outline-none
                      transition-shadow
                      duration-300
                      hover:shadow-[0_12px_30px_rgba(43,29,23,0.24)]
                      focus-visible:ring-2
                      focus-visible:ring-caramel
                    "
                  style={{
                    width: settings.thumbnailWidth,

                    height: settings.thumbnailHeight,

                    filter: `blur(${ringItem.blur}px)`,

                    zIndex: Math.round(ringItem.depth * 1000),
                  }}
                >
                  <img
                    src={ringItem.item.image}
                    alt=""
                    draggable={false}
                    className="
                        h-full
                        w-full
                        object-cover
                      "
                  />
                </motion.button>
              ))}
            </div>

            {/* ==================================================
                CENTER IMAGE
            ================================================== */}

            <div
              data-center
              className="
                absolute
                left-1/2
                top-1/2
                z-[5000]
                -translate-x-1/2
                -translate-y-1/2
              "
            >
              <AnimatePresence mode="wait">
                <motion.button
                  key={`${category}-${activeItem.id}`}
                  type="button"
                  initial={{
                    opacity: 0,
                    scale: 0.82,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.82,
                  }}
                  transition={{
                    duration: 0.55,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onPointerDown={(event) => event.stopPropagation()}
                  onClick={openViewer}
                  className="
                    group
                    pointer-events-auto
                    relative
                    overflow-hidden
                    rounded-[3px]
                    bg-white
                    shadow-[0_30px_75px_rgba(43,29,23,0.28)]
                    outline-none
                    focus-visible:ring-2
                    focus-visible:ring-caramel
                  "
                  style={{
                    width: settings.centerWidth,

                    height: settings.centerHeight,
                  }}
                >
                  <img
                    src={activeItem.image}
                    alt={activeItem.name}
                    draggable={false}
                    className="
                      h-full
                      w-full
                      object-cover
                      transition-transform
                      duration-700
                      group-hover:scale-[1.025]
                    "
                  />

                  {/* Small hover label */}

                  <div
                    className="
                      pointer-events-none
                      absolute
                      inset-x-0
                      bottom-0
                      flex
                      justify-center
                      bg-gradient-to-t
                      from-black/30
                      to-transparent
                      pb-3
                      pt-10
                      opacity-0
                      transition-opacity
                      duration-300
                      group-hover:opacity-100
                    "
                  >
                    <span
                      className="
                        rounded-full
                        bg-white/15
                        px-3
                        py-1.5
                        text-[9px]
                        font-semibold
                        uppercase
                        tracking-[0.2em]
                        text-white
                        backdrop-blur-md
                      "
                    >
                      View
                    </span>
                  </div>
                </motion.button>
              </AnimatePresence>
            </div>

            {/* ==================================================
                LEFT ARROW
            ================================================== */}

            <button
              type="button"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={(event) => {
                event.stopPropagation();

                previousItem();
              }}
              aria-label="Previous item"
              className="
                absolute
                left-1
                top-1/2
                z-[6000]
                flex
                h-10
                w-10
                -translate-y-1/2
                items-center
                justify-center
                rounded-full
                border
                border-espresso/10
                bg-cream
                text-espresso
                shadow-lg
                transition-all
                duration-300
                hover:bg-espresso
                hover:text-cream
                active:scale-95
                sm:left-4
                sm:h-12
                sm:w-12
                lg:left-5
              "
            >
              <ChevronLeft size={20} />
            </button>

            {/* ==================================================
                RIGHT ARROW
            ================================================== */}

            <button
              type="button"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={(event) => {
                event.stopPropagation();

                nextItem();
              }}
              aria-label="Next item"
              className="
                absolute
                right-1
                top-1/2
                z-[6000]
                flex
                h-10
                w-10
                -translate-y-1/2
                items-center
                justify-center
                rounded-full
                bg-espresso
                text-cream
                shadow-lg
                transition-all
                duration-300
                hover:bg-caramel
                active:scale-95
                sm:right-4
                sm:h-12
                sm:w-12
                lg:right-5
              "
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* ==================================================
              INSTRUCTION
          ================================================== */}

          <div className="mt-1 flex justify-center">
            <span
              className="
                rounded-full
                bg-espresso/[0.035]
                px-4
                py-2
                text-[10px]
                font-medium
                text-espresso/40
                sm:text-xs
              "
            >
              Auto rotating • Swipe or use the arrows
            </span>
          </div>

          {/* ==================================================
              INDICATORS
          ================================================== */}

          <div className="mt-5 flex justify-center gap-1.5">
            {items.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setAutoplayPaused(true);

                  setActiveIndex(index);
                }}
                aria-label={`Show ${item.name}`}
                className={`
                    h-1.5
                    rounded-full
                    transition-all
                    duration-300
                    ${
                      index === activeIndex
                        ? "w-8 bg-caramel"
                        : "w-1.5 bg-espresso/15 hover:bg-espresso/30"
                    }
                  `}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =======================================================
          FULLSCREEN IMAGE VIEWER
      ======================================================== */}

      <AnimatePresence>
        {viewerOpen && (
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            className="
              fixed
              inset-0
              z-[9999]
              flex
              items-center
              justify-center
              bg-black/90
              p-4
              backdrop-blur-md
            "
            onClick={closeViewer}
          >
            {/* =================================================
                CLOSE BUTTON
            ================================================== */}

            <button
              type="button"
              onClick={closeViewer}
              aria-label="Close image"
              className="
                absolute
                right-5
                top-5
                z-50
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-full
                bg-white/10
                text-white
                backdrop-blur-md
                transition-all
                duration-300
                hover:bg-caramel
                active:scale-95
              "
            >
              <X size={20} />
            </button>

            {/* =================================================
                LARGE IMAGE
            ================================================== */}

            <motion.img
              key={activeItem.id}
              initial={{
                opacity: 0,
                scale: 0.85,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                scale: 0.85,
              }}
              transition={{
                duration: 0.4,
                ease: [0.16, 1, 0.3, 1],
              }}
              src={activeItem.image}
              alt={activeItem.name}
              draggable={false}
              onClick={(event) => event.stopPropagation()}
              className="
                max-h-[90vh]
                max-w-[94vw]
                select-none
                object-contain
                drop-shadow-[0_40px_100px_rgba(0,0,0,0.55)]
              "
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
