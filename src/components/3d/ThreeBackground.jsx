import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from 'framer-motion';

const CODE_FRAGMENTS = [
  'const engineer = { name: "Hani Pathak", stack: "MERN • Flutter" };',
  'class HaniMobileApp extends StatelessWidget { Widget build() => Scaffold(); }',
  'router.get("/api/health", (req, res) => res.json({ status: "ok" }));',
  'await mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true });',
  'app.listen(5000, () => console.log("API ready"));',
  'flutter run -d chrome --release',
  'import { motion, useScroll } from "framer-motion";',
  'SELECT id, name, role FROM users WHERE active = true AND verified = 1;',
  'docker run -d -p 5000:5000 --name api-service hani/production:latest',
  'const [state, dispatch] = useReducer(systemReducer, initialCoreState);',
  'export default async function ServerAction({ data }) { return result; }',
  'final bloc = BlocProvider.of<NavigationCubit>(context);',
  'const orders = await Order.find({ userId: req.user.id });',
  'git commit -m "feat: add appointment booking"',
  'npm run build',
  'const scene = new THREE.Scene(); camera.position.z = 150;',
  'io.on("connection", (socket) => { socket.emit("SYS_READY", payload); });',
  'flutter build appbundle --release --tree-shake-icons [SUCCESS]',
  'res.status(200).json({ message: "Workout saved" });',
];

const ThreeBackground = () => {
  const mountRef = useRef(null);
  const codeCanvasRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const container = mountRef.current;
    const codeCanvas = codeCanvasRef.current;
    if (!container || !codeCanvas) return;
    if (reduceMotion) return;

    // ==========================================
    // 1. THREE.JS 3D STARFIELD & METEOR ENGINE
    // ==========================================
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1500
    );
    camera.position.z = 200;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 2,000+ Twinkling Stars
    const starCount = 2000;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    const starPalette = [
      new THREE.Color('#FFFFFF'),
      new THREE.Color('#E0F2FE'),
      new THREE.Color('#38BDF8'),
      new THREE.Color('#818CF8'),
      new THREE.Color('#C084FC'),
    ];

    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 1200;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 1200;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 800;

      const col = starPalette[Math.floor(Math.random() * starPalette.length)];
      starColors[i * 3] = col.r;
      starColors[i * 3 + 1] = col.g;
      starColors[i * 3 + 2] = col.b;
    }

    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    // Star radial canvas texture
    const starTextureCanvas = document.createElement('canvas');
    starTextureCanvas.width = 32;
    starTextureCanvas.height = 32;
    const sCtx = starTextureCanvas.getContext('2d');
    const sGrad = sCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
    sGrad.addColorStop(0, 'rgba(255,255,255,1)');
    sGrad.addColorStop(0.25, 'rgba(224,242,254,0.9)');
    sGrad.addColorStop(0.6, 'rgba(56,189,248,0.3)');
    sGrad.addColorStop(1, 'rgba(0,0,0,0)');
    sCtx.fillStyle = sGrad;
    sCtx.fillRect(0, 0, 32, 32);

    const starTexture = new THREE.CanvasTexture(starTextureCanvas);

    const starMaterial = new THREE.PointsMaterial({
      size: 2.8,
      vertexColors: true,
      map: starTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.85,
    });

    const starField = new THREE.Points(starGeometry, starMaterial);
    scene.add(starField);

    // Shooting Meteors
    const meteorCount = 4;
    const shootingStars = [];

    for (let i = 0; i < meteorCount; i++) {
      const lineGeo = new THREE.BufferGeometry();
      const linePositions = new Float32Array(6);
      lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));

      const lineMat = new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
      });

      const line = new THREE.Line(lineGeo, lineMat);
      scene.add(line);

      shootingStars.push({
        line,
        active: false,
        head: new THREE.Vector3(),
        tail: new THREE.Vector3(),
        velocity: new THREE.Vector3(),
        lifetime: 0,
        maxLife: 1.2,
      });
    }

    const triggerShootingStar = (meteor) => {
      const startX = (Math.random() - 0.5) * 600;
      const startY = 200 + Math.random() * 150;
      const startZ = -100 + (Math.random() - 0.5) * 200;

      meteor.head.set(startX, startY, startZ);
      meteor.tail.copy(meteor.head);

      const angle = Math.PI / 4 + (Math.random() - 0.5) * 0.4;
      const speed = 12 + Math.random() * 8;
      meteor.velocity.set(Math.cos(angle) * speed, -Math.sin(angle) * speed, (Math.random() - 0.5) * 4);

      meteor.lifetime = 0;
      meteor.maxLife = 0.8 + Math.random() * 0.6;
      meteor.active = true;
      meteor.line.material.opacity = 0.8;
    };

    // ==========================================
    // 2. FULL-SCREEN CONTINUOUS CODE RAIN CANVAS
    // ==========================================
    const codeCtx = codeCanvas.getContext('2d');
    let width = (codeCanvas.width = window.innerWidth);
    let height = (codeCanvas.height = window.innerHeight);

    const fontSize = 13;
    const columnSpacing = 22; // High density columns
    const columns = Math.floor(width / columnSpacing);

    // Code drop streams
    const drops = [];
    for (let i = 0; i < columns; i++) {
      drops.push({
        x: i * columnSpacing,
        y: Math.random() * -height,
        speed: 1.3 + Math.random() * 1.8,
        textSnippet: CODE_FRAGMENTS[i % CODE_FRAGMENTS.length],
        charOffset: Math.floor(Math.random() * 20),
        length: 20 + Math.floor(Math.random() * 18),
      });
    }

    // Parallax tracking
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    const handleMouseMove = (e) => {
      mouseX = (e.clientX - windowHalfX) * 0.05;
      mouseY = (e.clientY - windowHalfY) * 0.05;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Resize
    const handleResize = () => {
      width = codeCanvas.width = window.innerWidth;
      height = codeCanvas.height = window.innerHeight;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // ==========================================
    // 3. SYNCHRONIZED 60 FPS RENDER LOOP
    // ==========================================
    let animationFrameId;
    let clock = new THREE.Clock();
    let nextMeteorTime = 1.0;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Parallax smooth interpolation
      targetX += (mouseX - targetX) * 0.04;
      targetY += (mouseY - targetY) * 0.04;

      camera.position.x = targetX;
      camera.position.y = -targetY + 10;
      camera.lookAt(scene.position);

      starField.rotation.y = elapsed * 0.015;
      starField.rotation.x = elapsed * 0.008;
      starMaterial.opacity = 0.75 + Math.sin(elapsed * 2) * 0.15;

      // Meteors logic
      if (elapsed > nextMeteorTime) {
        const inactiveMeteor = shootingStars.find((m) => !m.active);
        if (inactiveMeteor) triggerShootingStar(inactiveMeteor);
        nextMeteorTime = elapsed + 1.5 + Math.random() * 2.5;
      }

      shootingStars.forEach((meteor) => {
        if (!meteor.active) return;
        meteor.lifetime += delta;
        const progress = meteor.lifetime / meteor.maxLife;

        if (progress >= 1) {
          meteor.active = false;
          meteor.line.material.opacity = 0;
          return;
        }

        meteor.head.add(meteor.velocity);
        meteor.tail.copy(meteor.head).sub(meteor.velocity.clone().multiplyScalar(4));

        const positions = meteor.line.geometry.attributes.position.array;
        positions[0] = meteor.head.x;
        positions[1] = meteor.head.y;
        positions[2] = meteor.head.z;
        positions[3] = meteor.tail.x;
        positions[4] = meteor.tail.y;
        positions[5] = meteor.tail.z;
        meteor.line.geometry.attributes.position.needsUpdate = true;

        if (progress < 0.2) {
          meteor.line.material.opacity = progress / 0.2;
        } else {
          meteor.line.material.opacity = 1 - (progress - 0.2) / 0.8;
        }
      });

      renderer.render(scene, camera);

      // Render Continuous Looping Cyber Code Stream
      codeCtx.clearRect(0, 0, width, height);
      codeCtx.font = `${fontSize}px "JetBrains Mono", Consolas, monospace`;

      drops.forEach((drop) => {
        drop.y += drop.speed;

        const str = drop.textSnippet;
        for (let j = 0; j < drop.length; j++) {
          const charY = drop.y - j * fontSize * 1.35;
          if (charY < 0 || charY > height) continue;

          const charIndex = (drop.charOffset + j) % str.length;
          const char = str[charIndex];

          if (j === 0) {
            // Highly luminous glowing leading character / head
            codeCtx.fillStyle = '#FFFFFF';
            codeCtx.shadowColor = '#38BDF8';
            codeCtx.shadowBlur = 14;
          } else if (j < 3) {
            codeCtx.fillStyle = 'rgba(56, 189, 248, 0.85)';
            codeCtx.shadowColor = '#06B6D4';
            codeCtx.shadowBlur = 6;
          } else {
            // Trailing body with high contrast readability
            const alpha = Math.max(0.08, (1 - j / drop.length) * 0.38);
            codeCtx.fillStyle = `rgba(6, 182, 212, ${alpha})`;
            codeCtx.shadowBlur = 0;
          }

          codeCtx.fillText(char, drop.x, charY);
        }

        // Loop reset when stream falls below bottom
        if (drop.y - drop.length * fontSize * 1.35 > height) {
          drop.y = Math.random() * -100;
          drop.speed = 1.3 + Math.random() * 1.8;
          drop.charOffset = Math.floor(Math.random() * 20);
          drop.textSnippet = CODE_FRAGMENTS[Math.floor(Math.random() * CODE_FRAGMENTS.length)];
        }
      });
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      starGeometry.dispose();
      starMaterial.dispose();
      starTexture.dispose();
      shootingStars.forEach((m) => {
        m.line.geometry.dispose();
        m.line.material.dispose();
      });
      renderer.dispose();
    };
  }, [reduceMotion]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-20 overflow-hidden bg-black select-none">
      {/* Three.js 3D Twinkling Starfield & Meteors */}
      <div ref={mountRef} className="absolute inset-0" />

      {/* Full-Screen Continuous Cyber Code Rain Canvas Loop */}
      <canvas
        ref={codeCanvasRef}
        className="absolute inset-0 opacity-20"
        style={{ mixBlendMode: 'screen' }}
      />
    </div>
  );
};

export default ThreeBackground;
