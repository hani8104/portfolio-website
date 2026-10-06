import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Sparkles, Layers, Cpu } from 'lucide-react';
import { sounds } from '../../utils/SoundManager';

const SKILLS_LIST = [
  { name: 'Flutter', level: 'Advanced', color: '#02569B' },
  { name: 'React.js', level: 'Expert', color: '#61DAFB' },
  { name: 'Node.js', level: 'Advanced', color: '#339933' },
  { name: 'MongoDB', level: 'Advanced', color: '#47A248' },
  { name: 'Express.js', level: 'Advanced', color: '#A3E635' },
  { name: 'Dart', level: 'Advanced', color: '#0175C2' },
  { name: 'Next.js', level: 'Advanced', color: '#E2E8F0' },
  { name: 'TypeScript', level: 'Advanced', color: '#3178C6' },
  { name: 'PostgreSQL', level: 'Intermediate', color: '#336791' },
  { name: 'Docker', level: 'Intermediate', color: '#2496ED' },
  { name: 'Tailwind CSS', level: 'Expert', color: '#06B6D4' },
  { name: 'JavaScript', level: 'Expert', color: '#F7DF1E' },
  { name: 'REST APIs', level: 'Expert', color: '#F43F5E' },
  { name: 'Firebase', level: 'Advanced', color: '#FFA611' },
  { name: 'Three.js 3D', level: 'Intermediate', color: '#38BDF8' },
];

const SkillSphere3D = () => {
  const mountRef = useRef(null);
  const [selectedSkill, setSelectedSkill] = useState(SKILLS_LIST[0]);
  const [projectedCoords, setProjectedCoords] = useState([]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 500;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.z = 18;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Group that rotates
    const sphereGroup = new THREE.Group();
    scene.add(sphereGroup);

    // Inner wireframe sphere
    const wireSphereGeom = new THREE.SphereGeometry(7, 24, 24);
    const wireSphereMat = new THREE.MeshBasicMaterial({
      color: 0x4f46e5,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    const wireSphere = new THREE.Mesh(wireSphereGeom, wireSphereMat);
    sphereGroup.add(wireSphere);

    // Fibonacci Sphere Distribution for skills
    const radius = 7.5;
    const count = SKILLS_LIST.length;
    const nodeVectors = [];

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      const vec = new THREE.Vector3(x, y, z);
      nodeVectors.push(vec);

      // Node point mesh
      const nodeGeo = new THREE.SphereGeometry(0.25, 16, 16);
      const nodeMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(SKILLS_LIST[i].color),
      });
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodeMesh.position.copy(vec);
      sphereGroup.add(nodeMesh);
    }

    // Dynamic Constellation Lines connecting near nodes
    const linePositions = [];
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dist = nodeVectors[i].distanceTo(nodeVectors[j]);
        if (dist < 8.5) {
          linePositions.push(
            nodeVectors[i].x, nodeVectors[i].y, nodeVectors[i].z,
            nodeVectors[j].x, nodeVectors[j].y, nodeVectors[j].z
          );
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(linePositions, 3)
    );
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.25,
    });
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    sphereGroup.add(lines);

    // Interaction variables
    let isDragging = false;
    let prevMouse = { x: 0, y: 0 };
    let velocity = { x: 0.003, y: 0.004 };

    const onPointerDown = (e) => {
      isDragging = true;
      prevMouse = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMouse.x;
      const deltaY = e.clientY - prevMouse.y;
      velocity.x = deltaY * 0.004;
      velocity.y = deltaX * 0.004;
      sphereGroup.rotation.y += velocity.y;
      sphereGroup.rotation.x += velocity.x;
      prevMouse = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    // Resize observer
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

    let animationFrameId;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Inertial damping rotation
      if (!isDragging && !reduceMotion) {
        sphereGroup.rotation.y += velocity.y;
        sphereGroup.rotation.x += velocity.x;
        // Keep minimum slow idle spin
        velocity.x += (0.001 - velocity.x) * 0.02;
        velocity.y += (0.002 - velocity.y) * 0.02;
      }

      // Project 3D node coordinates to 2D screen coordinates
      const coords = nodeVectors.map((v, idx) => {
        const worldPos = v.clone().applyMatrix4(sphereGroup.matrixWorld);
        const projected = worldPos.clone().project(camera);
        const sx = ((projected.x + 1) * width) / 2;
        const sy = ((-projected.y + 1) * height) / 2;
        const depth = worldPos.z; // for scale / opacity based on distance

        return {
          id: idx,
          x: sx,
          y: sy,
          depth: depth,
          scale: THREE.MathUtils.lerp(0.65, 1.1, (depth + radius) / (2 * radius)),
          opacity: THREE.MathUtils.lerp(0.25, 1.0, (depth + radius) / (2 * radius)),
          zIndex: Math.round((depth + radius) * 10),
          skill: SKILLS_LIST[idx],
        };
      });

      setProjectedCoords(coords);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      resizeObserver.disconnect();

      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      wireSphereGeom.dispose();
      wireSphereMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      renderer.dispose();
    };
  }, [reduceMotion]);

  return (
    <div className="relative w-full h-[540px] rounded-3xl overflow-hidden backdrop-blur-2xl border border-white/10 bg-slate-900/60 shadow-2xl flex items-center justify-center select-none">
      {/* Three.js Canvas */}
      <div
        ref={mountRef}
        className="absolute inset-0 cursor-grab active:cursor-grabbing"
      />

      {/* 2D Projected Floating Interactive Badges */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {projectedCoords.map((item) => (
          <div
            key={item.id}
            style={{
              transform: `translate(${item.x}px, ${item.y}px) translate(-50%, -50%) scale(${item.scale})`,
              opacity: item.opacity,
              zIndex: item.zIndex,
            }}
            className="pointer-events-auto absolute transition-opacity duration-150"
          >
            <button
              onClick={() => {
                setSelectedSkill(item.skill);
                sounds.play('click');
              }}
              onMouseEnter={() => sounds.play('hover')}
              style={{
                borderColor: selectedSkill?.name === item.skill.name ? item.skill.color : 'rgba(255,255,255,0.15)',
                boxShadow:
                  selectedSkill?.name === item.skill.name
                    ? `0 0 16px ${item.skill.color}`
                    : 'none',
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/85 backdrop-blur-md border text-xs font-bold text-white hover:scale-110 transition-all group"
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: item.skill.color }}
              />
              <span>{item.skill.name}</span>
            </button>
          </div>
        ))}
      </div>

      {/* Active Skill Telemetry Overlay */}
      {selectedSkill && (
        <Motion.div
          key={selectedSkill.name}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-6 left-6 right-6 md:right-auto md:w-80 p-4 rounded-2xl bg-slate-950/90 border border-cyan-500/30 backdrop-blur-xl shadow-2xl z-40 pointer-events-auto"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: selectedSkill.color }}
              />
              <h4 className="font-bold text-white text-base">{selectedSkill.name}</h4>
            </div>
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30">
              Toolkit
            </span>
          </div>
          <p className="text-xs text-slate-400 font-mono">
            Drag to rotate. Select a tool to see its name.
          </p>
        </Motion.div>
      )}

      {/* Top Banner Hint */}
      <div className="absolute top-4 left-6 flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/80 border border-white/10 backdrop-blur-md text-[11px] font-mono text-cyan-300 pointer-events-none">
        <Sparkles size={12} className="animate-spin text-cyan-400" />
        <span>EXPLORE THE TOOLKIT</span>
      </div>
    </div>
  );
};

export default SkillSphere3D;
