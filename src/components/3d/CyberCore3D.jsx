import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion as Motion } from 'framer-motion';
import { RotateCw, ShieldCheck, Sparkles, Cpu } from 'lucide-react';
import { sounds } from '../../utils/SoundManager';

const CyberCore3D = () => {
  const mountRef = useRef(null);
  const [activeMode, setActiveMode] = useState('quantum'); // 'quantum', 'wireframe', 'energy'
  const [isHovered, setIsHovered] = useState(false);

  // References for dynamic interaction
  const sceneRef = useRef(null);
  const coreMeshRef = useRef(null);
  const innerSphereRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const ring3Ref = useRef(null);
  const pointCloudRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Dimensions
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 7.5;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x06b6d4, 4, 50);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x4f46e5, 4, 50);
    pointLight2.position.set(-5, -5, 5);
    scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(0xa855f7, 3, 50);
    pointLight3.position.set(0, 5, -5);
    scene.add(pointLight3);

    // 1. Central Core: 3D Torus Knot
    const knotGeometry = new THREE.TorusKnotGeometry(1.4, 0.42, 120, 24, 2, 3);
    const knotMaterial = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      emissive: 0x4f46e5,
      emissiveIntensity: 0.6,
      roughness: 0.2,
      metalness: 0.85,
      wireframe: false,
    });
    const coreMesh = new THREE.Mesh(knotGeometry, knotMaterial);
    scene.add(coreMesh);
    coreMeshRef.current = coreMesh;

    // Wireframe overlay for cyber look
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const wireMesh = new THREE.Mesh(knotGeometry, wireMaterial);
    coreMesh.add(wireMesh);

    // 2. Inner Glowing Energy Sphere
    const innerGeometry = new THREE.IcosahedronGeometry(0.85, 2);
    const innerMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x06b6d4,
      emissiveIntensity: 1.5,
      roughness: 0.1,
      metalness: 0.9,
      wireframe: true,
    });
    const innerSphere = new THREE.Mesh(innerGeometry, innerMaterial);
    scene.add(innerSphere);
    innerSphereRef.current = innerSphere;

    // 3. Orbiting Cyber Gyroscope Rings
    const createRing = (radius, tube, color, rotX, rotY) => {
      const geom = new THREE.TorusGeometry(radius, tube, 16, 100);
      const mat = new THREE.MeshStandardMaterial({
        color: color,
        emissive: color,
        emissiveIntensity: 0.8,
        roughness: 0.3,
        metalness: 0.8,
      });
      const ring = new THREE.Mesh(geom, mat);
      ring.rotation.x = rotX;
      ring.rotation.y = rotY;
      scene.add(ring);
      return ring;
    };

    const ring1 = createRing(2.6, 0.03, 0x06b6d4, Math.PI / 4, 0);
    const ring2 = createRing(2.9, 0.03, 0x4f46e5, -Math.PI / 3, Math.PI / 6);
    const ring3 = createRing(3.2, 0.02, 0xa855f7, Math.PI / 2.5, -Math.PI / 4);

    ring1Ref.current = ring1;
    ring2Ref.current = ring2;
    ring3Ref.current = ring3;

    // 4. Orbital Cloud of Data Spark Particles
    const sparkCount = 200;
    const sparkGeo = new THREE.BufferGeometry();
    const sparkPositions = new Float32Array(sparkCount * 3);
    const sparkColors = new Float32Array(sparkCount * 3);

    for (let i = 0; i < sparkCount; i++) {
      const radius = 2.2 + Math.random() * 1.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      sparkPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      sparkPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      sparkPositions[i * 3 + 2] = radius * Math.cos(phi);

      sparkColors[i * 3] = 0.02;
      sparkColors[i * 3 + 1] = 0.71;
      sparkColors[i * 3 + 2] = 0.83;
    }

    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPositions, 3));
    sparkGeo.setAttribute('color', new THREE.BufferAttribute(sparkColors, 3));

    const sparkMat = new THREE.PointsMaterial({
      size: 0.06,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });

    const pointCloud = new THREE.Points(sparkGeo, sparkMat);
    scene.add(pointCloud);
    pointCloudRef.current = pointCloud;

    // Mouse Tracking Physics
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      if (isDragging) {
        const deltaX = e.clientX - previousMousePosition.x;
        const deltaY = e.clientY - previousMousePosition.y;
        targetRotationY += deltaX * 0.01;
        targetRotationX += deltaY * 0.01;
      } else {
        mouseX = x * 2.5;
        mouseY = y * 2.5;
      }

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handlePointerDown = (e) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
      sounds.play('click');
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);

    // Responsive Resize
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width: newW, height: newH } = entry.contentRect;
        if (newW && newH) {
          camera.aspect = newW / newH;
          camera.updateProjectionMatrix();
          renderer.setSize(newW, newH);
        }
      }
    });
    resizeObserver.observe(container);

    // Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();
      const speedMultiplier = isHovered ? 1.8 : 1.0;

      // Smooth camera / core rotation follow mouse
      if (!isDragging) {
        targetRotationY += (mouseX - targetRotationY) * 0.05;
        targetRotationX += (mouseY - targetRotationX) * 0.05;
      }

      if (coreMeshRef.current) {
        coreMeshRef.current.rotation.x += delta * 0.4 * speedMultiplier;
        coreMeshRef.current.rotation.y += delta * 0.6 * speedMultiplier;
        coreMeshRef.current.rotation.z = targetRotationY * 0.5;
      }

      if (innerSphereRef.current) {
        innerSphereRef.current.rotation.y -= delta * 0.8 * speedMultiplier;
        innerSphereRef.current.rotation.x += delta * 0.5 * speedMultiplier;
        const pulse = 1 + Math.sin(elapsed * 3) * 0.08;
        innerSphereRef.current.scale.set(pulse, pulse, pulse);
      }

      if (ring1Ref.current) {
        ring1Ref.current.rotation.z += delta * 0.7 * speedMultiplier;
        ring1Ref.current.rotation.y += delta * 0.3 * speedMultiplier;
      }
      if (ring2Ref.current) {
        ring2Ref.current.rotation.z -= delta * 0.5 * speedMultiplier;
        ring2Ref.current.rotation.x += delta * 0.4 * speedMultiplier;
      }
      if (ring3Ref.current) {
        ring3Ref.current.rotation.x -= delta * 0.6 * speedMultiplier;
        ring3Ref.current.rotation.y -= delta * 0.5 * speedMultiplier;
      }

      if (pointCloudRef.current) {
        pointCloudRef.current.rotation.y += delta * 0.2;
        pointCloudRef.current.rotation.x += delta * 0.1;
      }

      scene.rotation.y = targetRotationY * 0.4;
      scene.rotation.x = -targetRotationX * 0.4;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      resizeObserver.disconnect();

      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }

      knotGeometry.dispose();
      knotMaterial.dispose();
      innerGeometry.dispose();
      innerMaterial.dispose();
      renderer.dispose();
    };
  }, [isHovered]);

  // Handle Mode Switch
  const switchMode = (mode) => {
    setActiveMode(mode);
    sounds.play('activate');

    if (!coreMeshRef.current) return;
    if (mode === 'wireframe') {
      coreMeshRef.current.material.wireframe = true;
      coreMeshRef.current.material.emissiveIntensity = 1.0;
    } else if (mode === 'energy') {
      coreMeshRef.current.material.wireframe = false;
      coreMeshRef.current.material.color.setHex(0xa855f7);
      coreMeshRef.current.material.emissive.setHex(0x06b6d4);
      coreMeshRef.current.material.emissiveIntensity = 1.2;
    } else {
      // Quantum default
      coreMeshRef.current.material.wireframe = false;
      coreMeshRef.current.material.color.setHex(0x06b6d4);
      coreMeshRef.current.material.emissive.setHex(0x4f46e5);
      coreMeshRef.current.material.emissiveIntensity = 0.6;
    }
  };

  return (
    <div
      className="relative w-full aspect-square max-w-[540px] mx-auto select-none"
      onMouseEnter={() => {
        setIsHovered(true);
        sounds.play('hover');
      }}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Outer Cyber Glow Ambient */}
      <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-indigo-600/20 via-cyan-500/20 to-purple-600/20 blur-3xl pointer-events-none -z-10 animate-pulse" />

      {/* Cyber HUD Corner Brackets */}
      <div className="pointer-events-none absolute inset-0 z-10">
        <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-cyan-400/80 rounded-tl-lg" />
        <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-cyan-400/80 rounded-tr-lg" />
        <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-cyan-400/80 rounded-bl-lg" />
        <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-cyan-400/80 rounded-br-lg" />

        {/* Live Telemetry Status Pills */}
        <div className="absolute top-4 left-6 flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/80 border border-white/10 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
          </span>
          <span className="text-[11px] font-mono tracking-widest text-cyan-300 font-bold">
            SYS // ONLINE
          </span>
        </div>

        <div className="absolute top-4 right-6 flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 border border-white/10 backdrop-blur-md text-[11px] font-mono text-purple-300">
          <Cpu size={12} className="text-purple-400" />
          <span>WEBGL 60FPS</span>
        </div>

        <div className="absolute bottom-4 left-6 flex flex-col">
          <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">
            INTERACTION: DRAG & ROTATE
          </span>
          <span className="text-xs font-bold font-mono text-white">
            MERN QUANTUM CORE
          </span>
        </div>
      </div>

      {/* Mode Switch Controls */}
      <div className="absolute bottom-4 right-6 z-20 flex items-center gap-1.5 p-1 rounded-xl bg-slate-900/90 border border-white/10 backdrop-blur-xl">
        {[
          { id: 'quantum', label: 'Core', icon: Sparkles },
          { id: 'wireframe', label: 'Grid', icon: ShieldCheck },
          { id: 'energy', label: 'Surge', icon: RotateCw },
        ].map((btn) => {
          const Icon = btn.icon;
          const isActive = activeMode === btn.id;
          return (
            <button
              key={btn.id}
              onClick={() => switchMode(btn.id)}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-[0_0_10px_rgba(6,182,212,0.5)]'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon size={12} />
              <span>{btn.label}</span>
            </button>
          );
        })}
      </div>

      {/* Three.js Canvas Container */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing rounded-3xl overflow-hidden"
      />
    </div>
  );
};

export default CyberCore3D;
