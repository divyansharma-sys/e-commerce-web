import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCw, ZoomIn, ZoomOut, Maximize2, Minimize2, RefreshCw, Layers } from 'lucide-react';

export const Product3DViewer = ({
  modelType = 'headphones-studio',
  fallbackImage = '',
  accentColor = '#ff1e27',
  productName = 'Product 3D View'
}) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(true);

  // References for animation and controls
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const modelGroupRef = useRef(null);
  const reqIdRef = useRef(null);
  const accentMaterialsRef = useRef([]);

  // Mouse & Touch interaction state
  const isDraggingRef = useRef(false);
  const previousMousePositionRef = useRef({ x: 0, y: 0 });
  const rotationVelocityRef = useRef({ x: 0, y: 0 });
  const targetRotationRef = useRef({ x: 0.15, y: -0.4 });
  const currentRotationRef = useRef({ x: 0.15, y: -0.4 });
  const cameraDistanceRef = useRef(4.8);
  const targetCameraDistanceRef = useRef(4.8);

  // Check WebGL support
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setHasWebGL(false);
      }
    } catch {
      setHasWebGL(false);
    }
  }, []);

  // Update accent materials when accentColor prop changes
  useEffect(() => {
    if (accentMaterialsRef.current.length > 0) {
      accentMaterialsRef.current.forEach((mat) => {
        if (mat) {
          mat.color.set(accentColor);
          if (mat.emissive) {
            mat.emissive.set(accentColor);
          }
        }
      });
    }
  }, [accentColor]);

  useEffect(() => {
    if (!hasWebGL || !canvasRef.current || !containerRef.current) return;

    setLoading(true);
    accentMaterialsRef.current = [];

    // Scene Setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const width = containerRef.current.clientWidth || 500;
    const height = containerRef.current.clientHeight || 420;

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, cameraDistanceRef.current);
    cameraRef.current = camera;

    // Renderer with Anti-Aliasing and Alpha transparency
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    rendererRef.current = renderer;

    // Lighting Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    // Key Light
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(5, 8, 5);
    scene.add(keyLight);

    // Fill Light
    const fillLight = new THREE.DirectionalLight(0x60a5fa, 1.2);
    fillLight.position.set(-5, -2, -3);
    scene.add(fillLight);

    // Rim / Backlight (colored)
    const rimLight = new THREE.DirectionalLight(new THREE.Color(accentColor), 2.5);
    rimLight.position.set(0, -5, -4);
    scene.add(rimLight);

    // Group for the model
    const modelGroup = new THREE.Group();
    scene.add(modelGroup);
    modelGroupRef.current = modelGroup;

    // Materials
    const darkMatte = new THREE.MeshStandardMaterial({
      color: 0x18181b,
      roughness: 0.45,
      metalness: 0.2
    });

    const brushedMetal = new THREE.MeshStandardMaterial({
      color: 0x888899,
      roughness: 0.25,
      metalness: 0.85
    });

    const glossyAccent = new THREE.MeshStandardMaterial({
      color: new THREE.Color(accentColor),
      roughness: 0.15,
      metalness: 0.4,
      emissive: new THREE.Color(accentColor),
      emissiveIntensity: 0.25
    });
    accentMaterialsRef.current.push(glossyAccent);

    const glowingLED = new THREE.MeshBasicMaterial({
      color: new THREE.Color(accentColor)
    });
    accentMaterialsRef.current.push(glowingLED);

    // Construct 3D Procedural Models
    if (modelType.includes('headphones')) {
      // 1. Studio ANC Over-Ear Headphones
      // Headband Arc
      const curve = new THREE.EllipseCurve(0, 0.4, 1.2, 1.1, 0.2, Math.PI - 0.2, false, 0);
      const points = curve.getPoints(40);
      const curve3D = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p.x, p.y, 0)));
      const tubeGeo = new THREE.TubeGeometry(curve3D, 40, 0.08, 12, false);
      const headbandMesh = new THREE.Mesh(tubeGeo, brushedMetal);
      modelGroup.add(headbandMesh);

      // Headband Top Leather Cushion
      const padGeo = new THREE.CylinderGeometry(0.12, 0.12, 1.3, 16);
      const padMesh = new THREE.Mesh(padGeo, darkMatte);
      padMesh.rotation.z = Math.PI / 2;
      padMesh.position.set(0, 1.48, 0);
      modelGroup.add(padMesh);

      // Left & Right Earcups
      [-1.15, 1.15].forEach((xSide) => {
        const cupGroup = new THREE.Group();
        cupGroup.position.set(xSide, 0.45, 0);
        cupGroup.rotation.y = xSide > 0 ? -0.15 : 0.15;

        // Outer Cup Shell
        const shellGeo = new THREE.CylinderGeometry(0.55, 0.45, 0.35, 32);
        const shellMesh = new THREE.Mesh(shellGeo, darkMatte);
        shellMesh.rotation.z = Math.PI / 2;
        cupGroup.add(shellMesh);

        // Decorative Accent Bezel Ring
        const ringGeo = new THREE.TorusGeometry(0.5, 0.03, 16, 32);
        const ringMesh = new THREE.Mesh(ringGeo, glossyAccent);
        ringMesh.rotation.y = Math.PI / 2;
        ringMesh.position.x = xSide > 0 ? 0.12 : -0.12;
        cupGroup.add(ringMesh);

        // Glowing Core LED Logo
        const ledGeo = new THREE.CircleGeometry(0.18, 24);
        const ledMesh = new THREE.Mesh(ledGeo, glowingLED);
        ledMesh.rotation.y = xSide > 0 ? Math.PI / 2 : -Math.PI / 2;
        ledMesh.position.x = xSide > 0 ? 0.2 : -0.2;
        cupGroup.add(ledMesh);

        // Inner Plush Memory Foam Cushion
        const cushionGeo = new THREE.TorusGeometry(0.48, 0.16, 16, 32);
        const cushionMat = new THREE.MeshStandardMaterial({
          color: 0x121215,
          roughness: 0.85
        });
        const cushionMesh = new THREE.Mesh(cushionGeo, cushionMat);
        cushionMesh.rotation.y = Math.PI / 2;
        cushionMesh.position.x = xSide > 0 ? -0.14 : 0.14;
        cupGroup.add(cushionMesh);

        modelGroup.add(cupGroup);
      });
    } else if (modelType.includes('speaker')) {
      // 2. Rugged Cylindrical Bluetooth Speaker
      const speakerGeo = new THREE.CylinderGeometry(0.7, 0.7, 2.2, 32);
      const speakerMat = new THREE.MeshStandardMaterial({
        color: 0x1f2430,
        roughness: 0.6,
        metalness: 0.1
      });
      const speakerBody = new THREE.Mesh(speakerGeo, speakerMat);
      modelGroup.add(speakerBody);

      // Top & Bottom Caps
      [-1.1, 1.1].forEach((yPos) => {
        const capGeo = new THREE.CylinderGeometry(0.74, 0.74, 0.25, 32);
        const capMesh = new THREE.Mesh(capGeo, brushedMetal);
        capMesh.position.y = yPos;
        modelGroup.add(capMesh);

        // Glowing Passive Radiator Ring
        const ringGeo = new THREE.TorusGeometry(0.6, 0.04, 16, 32);
        const ringMesh = new THREE.Mesh(ringGeo, glossyAccent);
        ringMesh.rotation.x = Math.PI / 2;
        ringMesh.position.y = yPos + (yPos > 0 ? 0.1 : -0.1);
        modelGroup.add(ringMesh);
      });

      // Front Aura Logo Plate
      const badgeGeo = new THREE.BoxGeometry(0.1, 0.6, 0.2);
      const badgeMesh = new THREE.Mesh(badgeGeo, glowingLED);
      badgeMesh.position.set(0.71, 0, 0);
      modelGroup.add(badgeMesh);
    } else if (modelType.includes('smartwatch')) {
      // 3. Smartwatch with AMOLED Glass & Bezel
      const caseGeo = new THREE.BoxGeometry(1.4, 1.7, 0.35);
      const caseMesh = new THREE.Mesh(caseGeo, brushedMetal);
      modelGroup.add(caseMesh);

      // Curved AMOLED Screen Glass
      const glassGeo = new THREE.PlaneGeometry(1.22, 1.5);
      const glassMat = new THREE.MeshStandardMaterial({
        color: 0x050508,
        roughness: 0.05,
        metalness: 0.95
      });
      const glassMesh = new THREE.Mesh(glassGeo, glassMat);
      glassMesh.position.z = 0.18;
      modelGroup.add(glassMesh);

      // Glowing Watch UI Arc
      const uiArcGeo = new THREE.RingGeometry(0.35, 0.42, 32, 1, 0, Math.PI * 1.5);
      const uiArcMesh = new THREE.Mesh(uiArcGeo, glowingLED);
      uiArcMesh.position.z = 0.185;
      modelGroup.add(uiArcMesh);

      // Digital Rotary Crown Button
      const crownGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.2, 16);
      const crownMesh = new THREE.Mesh(crownGeo, glossyAccent);
      crownMesh.rotation.z = Math.PI / 2;
      crownMesh.position.set(0.78, 0.3, 0);
      modelGroup.add(crownMesh);

      // Top & Bottom Straps
      [-1.3, 1.3].forEach((yPos) => {
        const strapGeo = new THREE.BoxGeometry(1.1, 1.2, 0.15);
        const strapMat = new THREE.MeshStandardMaterial({
          color: 0x18181b,
          roughness: 0.7
        });
        const strapMesh = new THREE.Mesh(strapGeo, strapMat);
        strapMesh.position.y = yPos;
        modelGroup.add(strapMesh);
      });
    } else {
      // 4. Default: TWS Earbuds Charging Pod
      const podGeo = new THREE.SphereGeometry(1.0, 32, 24);
      podGeo.scale(1.2, 0.7, 0.85);
      const podMesh = new THREE.Mesh(podGeo, darkMatte);
      modelGroup.add(podMesh);

      // Hinge Seam Ring
      const seamGeo = new THREE.TorusGeometry(1.1, 0.02, 16, 40);
      seamGeo.scale(1.1, 0.78, 1);
      const seamMesh = new THREE.Mesh(seamGeo, brushedMetal);
      seamMesh.rotation.x = Math.PI / 2;
      modelGroup.add(seamMesh);

      // Battery LED Indicator
      const ledGeo = new THREE.CircleGeometry(0.06, 16);
      const ledMesh = new THREE.Mesh(ledGeo, glowingLED);
      ledMesh.position.set(0, 0, 0.86);
      modelGroup.add(ledMesh);

      // Accent Stripe
      const stripeGeo = new THREE.TorusGeometry(0.95, 0.03, 16, 32);
      stripeGeo.scale(1.18, 0.65, 0.75);
      const stripeMesh = new THREE.Mesh(stripeGeo, glossyAccent);
      stripeMesh.rotation.x = Math.PI / 2;
      stripeMesh.position.y = 0.05;
      modelGroup.add(stripeMesh);
    }

    // Subtle turntable ground glow
    const floorGeo = new THREE.CircleGeometry(2.2, 32);
    const floorMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(accentColor),
      transparent: true,
      opacity: 0.12
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.5;
    scene.add(floor);

    setLoading(false);

    // Animation Loop
    const animate = () => {
      reqIdRef.current = requestAnimationFrame(animate);

      // Damped Rotation
      if (autoRotate && !isDraggingRef.current) {
        targetRotationRef.current.y += 0.008;
      }

      // Smooth interpolation (lerp)
      currentRotationRef.current.x += (targetRotationRef.current.x - currentRotationRef.current.x) * 0.1;
      currentRotationRef.current.y += (targetRotationRef.current.y - currentRotationRef.current.y) * 0.1;

      if (modelGroupRef.current) {
        modelGroupRef.current.rotation.x = currentRotationRef.current.x;
        modelGroupRef.current.rotation.y = currentRotationRef.current.y;
      }

      // Smooth Zoom lerp
      cameraDistanceRef.current += (targetCameraDistanceRef.current - cameraDistanceRef.current) * 0.1;
      if (cameraRef.current) {
        cameraRef.current.position.z = cameraDistanceRef.current;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current || !cameraRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (reqIdRef.current) {
        cancelAnimationFrame(reqIdRef.current);
      }
      renderer.dispose();
    };
  }, [hasWebGL, modelType]);

  // Pointer Interaction Handlers
  const handlePointerDown = (e) => {
    isDraggingRef.current = true;
    previousMousePositionRef.current = {
      x: e.clientX || (e.touches && e.touches[0].clientX) || 0,
      y: e.clientY || (e.touches && e.touches[0].clientY) || 0
    };
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const currentX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    const currentY = e.clientY || (e.touches && e.touches[0].clientY) || 0;

    const deltaX = currentX - previousMousePositionRef.current.x;
    const deltaY = currentY - previousMousePositionRef.current.y;

    targetRotationRef.current.y += deltaX * 0.012;
    targetRotationRef.current.x = Math.max(-0.9, Math.min(0.9, targetRotationRef.current.x + deltaY * 0.012));

    previousMousePositionRef.current = { x: currentX, y: currentY };
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  // Zoom Controls
  const zoomIn = () => {
    targetCameraDistanceRef.current = Math.max(2.5, targetCameraDistanceRef.current - 0.6);
  };

  const zoomOut = () => {
    targetCameraDistanceRef.current = Math.min(7.5, targetCameraDistanceRef.current + 0.6);
  };

  const resetView = () => {
    targetRotationRef.current = { x: 0.15, y: -0.4 };
    targetCameraDistanceRef.current = 4.8;
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen?.().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
    }
  };

  if (!hasWebGL) {
    return (
      <div className="three-fallback-wrap">
        <img src={fallbackImage} alt={productName} className="three-fallback-img" />
        <div className="three-fallback-banner">
          <Layers size={16} /> 3D View Unavailable on this device
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`three-viewer-wrapper ${isFullscreen ? 'is-fullscreen' : ''}`}
      onMouseDown={handlePointerDown}
      onMouseMove={handlePointerMove}
      onMouseUp={handlePointerUp}
      onMouseLeave={handlePointerUp}
      onTouchStart={handlePointerDown}
      onTouchMove={handlePointerMove}
      onTouchEnd={handlePointerUp}
    >
      {/* 3D WebGL Canvas */}
      <canvas ref={canvasRef} className="three-canvas" />

      {/* Loading Overlay */}
      {loading && (
        <div className="three-loading-overlay">
          <div className="three-spinner"></div>
          <span>Loading Interactive 3D Model...</span>
        </div>
      )}

      {/* Floating Instructions & Badge */}
      <div className="three-hint-badge">
        <span className="dot-pulse"></span>
        <span>Interactive 3D • Drag to Rotate</span>
      </div>

      {/* Overlay Action Toolbar */}
      <div className="three-controls-bar">
        <button
          onClick={(e) => {
            e.stopPropagation();
            setAutoRotate(!autoRotate);
          }}
          className={`three-btn ${autoRotate ? 'active' : ''}`}
          title={autoRotate ? 'Pause Auto-Spin' : 'Start Auto-Spin'}
        >
          <RotateCw size={17} />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            zoomIn();
          }}
          className="three-btn"
          title="Zoom In"
        >
          <ZoomIn size={17} />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            zoomOut();
          }}
          className="three-btn"
          title="Zoom Out"
        >
          <ZoomOut size={17} />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            resetView();
          }}
          className="three-btn"
          title="Reset Angle"
        >
          <RefreshCw size={17} />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFullscreen();
          }}
          className="three-btn"
          title="Toggle Fullscreen"
        >
          {isFullscreen ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
        </button>
      </div>

      <style>{`
        .three-viewer-wrapper {
          position: relative;
          width: 100%;
          height: 100%;
          min-height: 380px;
          background: radial-gradient(circle at center, rgba(30, 35, 52, 0.45) 0%, rgba(10, 11, 16, 0.95) 75%);
          border-radius: var(--radius-lg);
          overflow: hidden;
          cursor: grab;
          user-select: none;
          touch-action: none;
          border: 1px solid var(--border-subtle);
        }
        .three-viewer-wrapper:active {
          cursor: grabbing;
        }
        .three-viewer-wrapper.is-fullscreen {
          position: fixed;
          inset: 0;
          z-index: 99999;
          width: 100vw;
          height: 100vh;
          border-radius: 0;
          background: #08090d;
        }
        .three-canvas {
          width: 100%;
          height: 100%;
          display: block;
        }
        .three-hint-badge {
          position: absolute;
          top: 18px;
          left: 18px;
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(10, 12, 18, 0.75);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 6px 14px;
          border-radius: 9999px;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #fff;
          pointer-events: none;
        }
        .dot-pulse {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--accent-primary);
          box-shadow: 0 0 10px var(--accent-primary);
          animation: pulse 1.5s infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.3); }
        }
        .three-controls-bar {
          position: absolute;
          bottom: 18px;
          right: 18px;
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(12, 14, 22, 0.85);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          padding: 6px 10px;
          border-radius: 9999px;
          z-index: 10;
        }
        .three-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: #cbd5e1;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        .three-btn:hover {
          background: rgba(255, 255, 255, 0.15);
          color: #fff;
          transform: scale(1.08);
        }
        .three-btn.active {
          background: var(--accent-primary);
          color: #fff;
          border-color: var(--accent-primary);
          box-shadow: 0 0 10px var(--accent-glow);
        }
        .three-loading-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 14px;
          background: rgba(8, 9, 13, 0.85);
          color: #fff;
          font-size: 0.9rem;
          font-weight: 600;
        }
        .three-spinner {
          width: 38px;
          height: 38px;
          border: 3px solid rgba(255, 255, 255, 0.1);
          border-top-color: var(--accent-primary);
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }
        .three-fallback-wrap {
          width: 100%;
          height: 100%;
          min-height: 350px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #11141f;
          border-radius: var(--radius-lg);
          position: relative;
        }
        .three-fallback-img {
          max-height: 300px;
          object-fit: contain;
        }
        .three-fallback-banner {
          position: absolute;
          bottom: 16px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(0, 0, 0, 0.8);
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.8rem;
          color: #94a3b8;
        }
      `}</style>
    </div>
  );
};
