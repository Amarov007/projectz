import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import * as THREE from 'three';

interface AwardsSculpture3DProps {
  lang?: 'ar' | 'en';
  className?: string;
}

interface SceneControls {
  reset: () => void;
  setSpinning: (spinning: boolean) => void;
}

export function AwardsSculpture3D({ className = '', lang = 'ar' }: AwardsSculpture3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const controlsRef = useRef<SceneControls | null>(null);
  const [autoSpin, setAutoSpin] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let started = false;
    let cleanupFn: (() => void) | null = null;

    // Lazy-init WebGL ONLY when user approaches section (zero initial load stall!)
    const startObserver = new IntersectionObserver(
      (entries) => {
        if (started || disposed) return;
        if (!entries.some((e) => e.isIntersecting)) return;
        started = true;
        startObserver.disconnect();
        const result = initScene(container);
        controlsRef.current = result.controls;
        cleanupFn = result.cleanup;
      },
      { rootMargin: '250px' },
    );

    startObserver.observe(container);

    return () => {
      disposed = true;
      startObserver.disconnect();
      controlsRef.current = null;
      if (cleanupFn) cleanupFn();
    };
  }, []);

  const toggleSpin = () => {
    setAutoSpin((prev) => {
      const next = !prev;
      controlsRef.current?.setSpinning(next);
      return next;
    });
  };

  const handleReset = () => {
    controlsRef.current?.reset();
  };

  return (
    <div className="flex flex-col gap-3">
      <div
        ref={containerRef}
        className={`relative w-full h-[300px] sm:h-[360px] select-none cursor-grab active:cursor-grabbing touch-pan-y ${className}`}
        aria-label="Interactive 3D sculpture — drag to rotate and tilt"
      />
      <div className="flex items-center justify-between gap-2 px-1">
        <button
          type="button"
          onClick={toggleSpin}
          className="h-9 px-3.5 rounded-full bg-white/[0.08] border border-white/15 hover:border-[#3DFF90] hover:text-[#3DFF90] text-white/85 text-sm font-mono-tech inline-flex items-center gap-1.5 active:scale-95 transition-colors cursor-pointer"
        >
          {autoSpin ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{lang === 'ar' ? (autoSpin ? 'إيقاف الدوران' : 'دوران تلقائي') : autoSpin ? 'Pause Spin' : 'Auto Spin'}</span>
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="h-9 px-3.5 rounded-full bg-white/[0.08] border border-white/15 hover:border-[#3DFF90] hover:text-[#3DFF90] text-white/85 text-sm font-mono-tech inline-flex items-center gap-1.5 active:scale-95 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{lang === 'ar' ? 'إعادة' : 'Reset'}</span>
        </button>
      </div>
    </div>
  );
}

function initScene(container: HTMLDivElement): { cleanup: () => void; controls: SceneControls } {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = Math.max(Math.round(container.clientWidth), 240);
  const height = Math.max(Math.round(container.clientHeight), 260);

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'low-power',
    });
  } catch {
    return {
      cleanup: () => {},
      controls: { reset: () => {}, setSpinning: () => {} },
    };
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
  renderer.setSize(width, height);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 50);
  camera.position.set(0.15, 0.9, 6.2);
  camera.lookAt(0, 0.1, 0);

  // Fast, crisp 3-point lighting (zero PMREM/shadowMap stalls)
  const hemi = new THREE.HemisphereLight(0xf4f7fa, 0x1a1a19, 1.55);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xffffff, 2.3);
  key.position.set(4, 6, 5);
  scene.add(key);

  const rim = new THREE.DirectionalLight(0x3dff90, 1.85);
  rim.position.set(-4, 2.5, -2.5);
  scene.add(rim);

  const steelMat = new THREE.MeshStandardMaterial({
    color: 0xd8dcdf,
    metalness: 0.8,
    roughness: 0.24,
  });

  const obsidianMat = new THREE.MeshStandardMaterial({
    color: 0x1a1a19,
    metalness: 0.38,
    roughness: 0.4,
  });

  const signalMat = new THREE.MeshStandardMaterial({
    color: 0x3dff90,
    emissive: 0x18c460,
    emissiveIntensity: 0.55,
    metalness: 0.32,
    roughness: 0.22,
  });

  const group = new THREE.Group();
  scene.add(group);

  const baseGeo = new THREE.BoxGeometry(1.75, 0.22, 1.32);
  const base = new THREE.Mesh(baseGeo, obsidianMat);
  base.position.y = -1.35;
  group.add(base);

  const collarGeo = new THREE.BoxGeometry(1.44, 0.08, 1.04);
  const collar = new THREE.Mesh(collarGeo, signalMat);
  collar.position.y = -1.2;
  group.add(collar);

  const mainShape = new THREE.Shape();
  mainShape.moveTo(-0.52, 0);
  mainShape.lineTo(0.42, 0);
  mainShape.lineTo(0.68, 2.45);
  mainShape.lineTo(0.16, 2.85);
  mainShape.lineTo(-0.3, 1.75);
  mainShape.closePath();

  const mainGeo = new THREE.ExtrudeGeometry(mainShape, {
    depth: 0.32,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.04,
    bevelSegments: 2,
  });
  mainGeo.center();
  const mainBlade = new THREE.Mesh(mainGeo, steelMat);
  mainBlade.position.set(0.06, 0.35, 0);
  mainBlade.rotation.y = -0.18;
  group.add(mainBlade);

  const wingShape = new THREE.Shape();
  wingShape.moveTo(-0.34, 0);
  wingShape.lineTo(0.26, 0);
  wingShape.lineTo(0.06, 2.35);
  wingShape.lineTo(-0.48, 1.9);
  wingShape.closePath();

  const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
    depth: 0.2,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 1,
  });
  wingGeo.center();
  const wing = new THREE.Mesh(wingGeo, obsidianMat);
  wing.position.set(-0.26, 0.14, -0.2);
  wing.rotation.y = 0.24;
  group.add(wing);

  const inlayGeo = new THREE.BoxGeometry(0.055, 2.15, 0.07);
  const inlay = new THREE.Mesh(inlayGeo, signalMat);
  inlay.position.set(-0.04, 0.18, 0.22);
  inlay.rotation.z = -0.05;
  group.add(inlay);

  // Subtle architectural orbital ring framing the sculpture
  const ringGeo = new THREE.TorusGeometry(1.75, 0.018, 10, 64);
  const ring = new THREE.Mesh(ringGeo, steelMat);
  ring.position.y = 0.1;
  ring.rotation.x = Math.PI * 0.42;
  ring.rotation.y = 0.22;
  group.add(ring);

  const accentRingGeo = new THREE.TorusGeometry(1.98, 0.012, 8, 64);
  const accentRing = new THREE.Mesh(accentRingGeo, signalMat);
  accentRing.position.y = 0.12;
  accentRing.rotation.x = Math.PI * 0.58;
  accentRing.rotation.y = -0.28;
  group.add(accentRing);

  // Interactive drag-to-rotate with smooth momentum/inertia on X & Y
  let isDragging = false;
  let isHovered = false;
  let autoSpinEnabled = !prefersReducedMotion;
  let prevX = 0;
  let prevY = 0;
  let velX = 0;
  let velY = 0;
  let targetRotY = 0.28;
  let currentRotY = 0.28;
  let targetRotX = 0.05;
  let currentRotX = 0.05;
  let isVisible = true;
  let disposed = false;
  let rafId = 0;
  let clock = 0;

  const onDown = (e: PointerEvent) => {
    isDragging = true;
    prevX = e.clientX;
    prevY = e.clientY;
    velX = 0;
    velY = 0;
  };
  const onMove = (e: PointerEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - prevX;
    const dy = e.clientY - prevY;
    prevX = e.clientX;
    prevY = e.clientY;
    velY = dx * 0.011;
    velX = dy * 0.006;
    targetRotY += velY;
    targetRotX = Math.max(-0.45, Math.min(0.45, targetRotX + velX));
  };
  const onUp = () => {
    isDragging = false;
  };
  const onEnter = () => {
    isHovered = true;
  };
  const onLeave = () => {
    isHovered = false;
  };

  container.addEventListener('pointerdown', onDown, { passive: true });
  container.addEventListener('pointerenter', onEnter, { passive: true });
  container.addEventListener('pointerleave', onLeave, { passive: true });
  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('pointerup', onUp, { passive: true });

  const visObserver = new IntersectionObserver(
    (entries) => {
      isVisible = entries.some((e) => e.isIntersecting);
    },
    { threshold: 0.05 },
  );
  visObserver.observe(container);

  const onResize = () => {
    const nextW = Math.max(Math.round(container.clientWidth), 200);
    if (nextW === width) return;
    width = nextW;
    const h = Math.max(Math.round(container.clientHeight), 260);
    camera.aspect = width / h;
    camera.updateProjectionMatrix();
    renderer.setSize(width, h);
    renderer.render(scene, camera);
  };
  window.addEventListener('resize', onResize);

  renderer.render(scene, camera);

  const tick = () => {
    if (disposed) return;
    if (isVisible) {
      clock += 0.016;
      if (!isDragging) {
        if (autoSpinEnabled) targetRotY += 0.0055;
        targetRotY += velY;
        velY *= 0.92;
        velX *= 0.92;
      }
      currentRotY += (targetRotY - currentRotY) * 0.1;
      currentRotX += (targetRotX - currentRotX) * 0.1;
      group.rotation.y = currentRotY;
      group.rotation.x = currentRotX;
      if (!prefersReducedMotion) {
        ring.rotation.z = clock * 0.25;
        accentRing.rotation.z = -clock * 0.35;
      }
      const targetRim = isHovered ? 2.6 : 1.85;
      rim.intensity += (targetRim - rim.intensity) * 0.08;
      renderer.render(scene, camera);
    }
    rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);

  return {
    controls: {
      reset: () => {
        targetRotY = 0.28;
        targetRotX = 0.05;
        velX = 0;
        velY = 0;
      },
      setSpinning: (spinning: boolean) => {
        autoSpinEnabled = spinning && !prefersReducedMotion;
      },
    },
    cleanup: () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      visObserver.disconnect();
      window.removeEventListener('resize', onResize);
      container.removeEventListener('pointerdown', onDown);
      container.removeEventListener('pointerenter', onEnter);
      container.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);

      baseGeo.dispose();
      collarGeo.dispose();
      mainGeo.dispose();
      wingGeo.dispose();
      inlayGeo.dispose();
      ringGeo.dispose();
      accentRingGeo.dispose();
      steelMat.dispose();
      obsidianMat.dispose();
      signalMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
