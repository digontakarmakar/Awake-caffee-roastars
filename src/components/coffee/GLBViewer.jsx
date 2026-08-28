import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export default function GLBViewer({ modelUrl }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container || !modelUrl) return;

    // ============================================
    // SCENE
    // ============================================

    const scene = new THREE.Scene();

    // ============================================
    // CAMERA
    // ============================================

    const camera = new THREE.PerspectiveCamera(
      35,
      container.clientWidth / container.clientHeight,
      0.01,
      100,
    );

    camera.position.set(0, 1.5, 4);

    // ============================================
    // RENDERER
    // ============================================

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    renderer.setSize(container.clientWidth, container.clientHeight);

    renderer.outputColorSpace = THREE.SRGBColorSpace;

    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    // ============================================
    // LIGHTING
    // ============================================

    const ambientLight = new THREE.HemisphereLight(0xfff4e6, 0x2b1d17, 2.2);

    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);

    keyLight.position.set(4, 6, 5);
    keyLight.castShadow = true;

    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffd2a8, 1.5);

    fillLight.position.set(-4, 3, 2);

    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffc58a, 1.2);

    rimLight.position.set(2, 4, -5);

    scene.add(rimLight);

    // ============================================
    // FLOOR SHADOW
    // ============================================

    const shadowGeometry = new THREE.CircleGeometry(1.6, 64);

    const shadowMaterial = new THREE.MeshBasicMaterial({
      color: 0x2b1d17,
      transparent: true,
      opacity: 0.12,
      depthWrite: false,
    });

    const shadow = new THREE.Mesh(shadowGeometry, shadowMaterial);

    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -0.9;
    shadow.scale.set(1.2, 0.65, 1);

    scene.add(shadow);

    // ============================================
    // MODEL
    // ============================================

    let model = null;

    const loader = new GLTFLoader();

    loader.load(
      modelUrl,

      (gltf) => {
        model = gltf.scene;

        // ------------------------------------------
        // Calculate model bounds
        // ------------------------------------------

        const box = new THREE.Box3().setFromObject(model);

        const center = box.getCenter(new THREE.Vector3());

        const size = box.getSize(new THREE.Vector3());

        // ------------------------------------------
        // Center model
        // ------------------------------------------

        model.position.sub(center);

        // ------------------------------------------
        // Scale model
        // ------------------------------------------

        const maxDimension = Math.max(size.x, size.y, size.z);

        const targetSize = 2.4;

        const scale = targetSize / maxDimension;

        model.scale.setScalar(scale);

        // ------------------------------------------
        // Move model slightly upward
        // ------------------------------------------

        model.position.y = -0.15;

        // ------------------------------------------
        // Shadows
        // ------------------------------------------

        model.traverse((child) => {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;

            if (child.material) {
              child.material.needsUpdate = true;
            }
          }
        });

        scene.add(model);
      },

      // Loading progress
      (progressEvent) => {
        if (progressEvent.total) {
          const percent = (progressEvent.loaded / progressEvent.total) * 100;

          console.log(`3D model loading: ${percent.toFixed(0)}%`);
        }
      },

      // Error
      (error) => {
        console.error("Failed to load GLB:", error);
      },
    );

    // ============================================
    // ORBIT CONTROLS
    // ============================================

    const controls = new OrbitControls(camera, renderer.domElement);

    controls.enableDamping = true;
    controls.dampingFactor = 0.06;

    // Rotate with mouse/finger
    controls.enableRotate = true;

    // Zoom
    controls.enableZoom = true;

    // Pan disabled
    controls.enablePan = false;

    // Zoom limits
    controls.minDistance = 2;
    controls.maxDistance = 6;

    // Vertical rotation limits
    controls.minPolarAngle = Math.PI * 0.25;

    controls.maxPolarAngle = Math.PI * 0.8;

    // Smooth target
    controls.target.set(0, 0, 0);

    // ============================================
    // RESIZE
    // ============================================

    const handleResize = () => {
      if (!container) return;

      const width = container.clientWidth;
      const height = container.clientHeight;

      if (!width || !height) return;

      camera.aspect = width / height;

      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    // ============================================
    // ANIMATION
    // ============================================

    let animationId;

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      controls.update();

      renderer.render(scene, camera);
    };

    animate();

    // ============================================
    // CLEANUP
    // ============================================

    return () => {
      cancelAnimationFrame(animationId);

      window.removeEventListener("resize", handleResize);

      controls.dispose();

      if (model) {
        model.traverse((child) => {
          if (child.isMesh) {
            child.geometry?.dispose();

            if (Array.isArray(child.material)) {
              child.material.forEach((material) => {
                material.dispose();
              });
            } else {
              child.material?.dispose();
            }
          }
        });
      }

      renderer.dispose();

      if (container && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [modelUrl]);

  return <div ref={containerRef} className="h-full w-full" />;
}
