import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function Hero3DCanvas({ theme }) {
  const containerRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    const isMobile = window.innerWidth < 768;
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    const isDark = theme === 'dark';
    const primaryHex = isDark ? 0x9b99ff : 0x7775e8;
    const accentHex = isDark ? 0x6c69e0 : 0x5653c7;
    const softHex = isDark ? 0x2c2a4a : 0xe9e8ff;

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, isDark ? 0.7 : 0.95);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, isDark ? 1.5 : 1.3);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(primaryHex, isDark ? 4.5 : 3.0, 20);
    rimLight.position.set(-4, -2, 4);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Sculptural central knot
    const knotGeo = new THREE.TorusKnotGeometry(1.25, 0.34, isMobile ? 72 : 120, 20, 2, 3);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: primaryHex,
      roughness: 0.22,
      metalness: 0.12,
      transmission: 0.18,
      clearcoat: 0.85,
      clearcoatRoughness: 0.18,
      transparent: true,
      opacity: isDark ? 0.88 : 0.82,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    rootGroup.add(knotMesh);

    // Subtle geometric wireframe cage
    const cageGeo = new THREE.IcosahedronGeometry(2.35, 1);
    const cageEdges = new THREE.EdgesGeometry(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: accentHex,
      transparent: true,
      opacity: isDark ? 0.28 : 0.22,
    });
    const cageLines = new THREE.LineSegments(cageEdges, cageMat);
    rootGroup.add(cageLines);

    // Orbiting rings
    const ringGeo1 = new THREE.TorusGeometry(2.65, 0.018, 12, 96);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: primaryHex,
      transparent: true,
      opacity: isDark ? 0.45 : 0.35,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI / 3, Math.PI / 6, 0);
    rootGroup.add(ring1);

    // Floating small spheres
    const orbGeo = new THREE.SphereGeometry(0.14, 20, 20);
    const orbMat = new THREE.MeshStandardMaterial({
      color: softHex,
      emissive: primaryHex,
      emissiveIntensity: isDark ? 0.55 : 0.25,
      roughness: 0.2,
    });

    const orbs = [];
    const orbConfigs = [
      { radius: 2.65, speed: 0.55, offset: 0 },
      { radius: 2.15, speed: -0.42, offset: 2.1 },
      { radius: 2.85, speed: 0.32, offset: 4.3 },
    ];
    orbConfigs.forEach((cfg) => {
      const orb = new THREE.Mesh(orbGeo, orbMat);
      rootGroup.add(orb);
      orbs.push({ mesh: orb, ...cfg });
    });

    // Subtle ambient particles
    const particleCount = isMobile ? 45 : 90;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 9.5;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: primaryHex,
      size: 0.055,
      transparent: true,
      opacity: isDark ? 0.65 : 0.48,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Pointer interaction
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };

    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetPointer.x = THREE.MathUtils.clamp(nx, -1, 1);
      targetPointer.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 400;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const t = clock.getElapsedTime();

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.05;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.05;

      if (!reducedMotion) {
        knotMesh.rotation.x = t * 0.22 + currentPointer.y * 0.35;
        knotMesh.rotation.y = t * 0.3 + currentPointer.x * 0.45;

        cageLines.rotation.x = -t * 0.08 + currentPointer.y * 0.18;
        cageLines.rotation.y = -t * 0.12 + currentPointer.x * 0.22;

        ring1.rotation.z = t * 0.18;
        particles.rotation.y = t * 0.03;

        orbs.forEach((item, index) => {
          const angle = t * item.speed + item.offset;
          item.mesh.position.set(
            Math.cos(angle) * item.radius,
            Math.sin(angle * 0.8 + index) * 1.1,
            Math.sin(angle) * (item.radius * 0.45)
          );
        });
      }

      rootGroup.position.x = currentPointer.x * 0.28;
      rootGroup.position.y = currentPointer.y * 0.22;

      renderer.render(scene, camera);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      knotGeo.dispose();
      knotMat.dispose();
      cageGeo.dispose();
      cageEdges.dispose();
      cageMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      orbGeo.dispose();
      orbMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme, reducedMotion]);

  return <div ref={containerRef} className="hero-3d-canvas" aria-hidden="true" />;
}
