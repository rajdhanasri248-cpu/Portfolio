import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// Pre-allocated math helpers outside render loop (zero GC churn)
const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

interface Intro3DSceneProps {
  /** Subtle camera shift when user enters interactive inspect mode */
  inspectMode: boolean;
  /** Offset sculpture horizontally on wide desktop screens so left copy stays readable */
  offsetX?: boolean;
}

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createGlowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      6,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, 'rgba(139, 92, 246, 0.42)');
    grad.addColorStop(0.38, 'rgba(124, 58, 237, 0.14)');
    grad.addColorStop(1, 'rgba(5, 5, 5, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function Intro3DScene({ inspectMode, offsetX = true }: Intro3DSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inspectRef = useRef(inspectMode);
  const offsetXRef = useRef(offsetX);

  useEffect(() => {
    inspectRef.current = inspectMode;
  }, [inspectMode]);

  useEffect(() => {
    offsetXRef.current = offsetX;
  }, [offsetX]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    renderer.setClearColor(0x050505, 1);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050505);
    scene.fog = new THREE.FogExp2(0x050505, 0.045);

    // Mandatory RoomEnvironment studio reflections for realistic brushed metals & crystal
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 7.6);

    // Balanced warm/cool studio lighting rig + subtle violet rim
    const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.2);
    keyLight.position.set(6, 7, 6);
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight(0xb8c5ff, 0x09090d, 0.9);
    scene.add(hemiLight);

    const rimLight = new THREE.DirectionalLight(0xa78bfa, 2.8);
    rimLight.position.set(-6, 3, -5);
    scene.add(rimLight);

    const accentPoint = new THREE.PointLight(0x8b5cf6, 12, 16, 1.8);
    accentPoint.position.set(0, 0, 1.6);
    scene.add(accentPoint);

    // --- Composite Multi-Part Quantum–Neural Core Assembly ---
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const assembly = new THREE.Group();
    rootGroup.add(assembly);

    const disposables: { dispose: () => void }[] = [];

    // 1. Inner obsidian-violet crystal core
    const coreGeo = new THREE.IcosahedronGeometry(0.95, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e1635,
      emissive: 0x4c1d95,
      emissiveIntensity: 0.65,
      metalness: 0.35,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    assembly.add(coreMesh);
    disposables.push(coreGeo, coreMat);

    // 2. Crisp metallic faceted wireframe edges wrapping the core
    const cageSourceGeo = new THREE.IcosahedronGeometry(1.18, 1);
    const cageGeo = new THREE.EdgesGeometry(cageSourceGeo);
    cageSourceGeo.dispose();
    const cageMat = new THREE.LineBasicMaterial({
      color: 0xc4b5fd,
      transparent: true,
      opacity: 0.6,
    });
    const cageLines = new THREE.LineSegments(cageGeo, cageMat);
    assembly.add(cageLines);
    disposables.push(cageGeo, cageMat);

    // 3. Central luminous nucleus sphere
    const nucleusGeo = new THREE.OctahedronGeometry(0.42, 2);
    const nucleusMat = new THREE.MeshStandardMaterial({
      color: 0xf5f3ff,
      emissive: 0xa78bfa,
      emissiveIntensity: 1.5,
      metalness: 0.1,
      roughness: 0.2,
    });
    const nucleusMesh = new THREE.Mesh(nucleusGeo, nucleusMat);
    assembly.add(nucleusMesh);
    disposables.push(nucleusGeo, nucleusMat);

    // 4. Three precision gyroscope orbital rings (varied roughness/metalness)
    const ring1Geo = new THREE.TorusGeometry(1.85, 0.032, 20, 120);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0xd4d4d8,
      metalness: 0.92,
      roughness: 0.22,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI * 0.36, 0.18, 0);
    assembly.add(ring1);
    disposables.push(ring1Geo, ring1Mat);

    const ring2Geo = new THREE.TorusGeometry(2.35, 0.045, 20, 128);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x27272a,
      metalness: 0.85,
      roughness: 0.42,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.3, 0.2);
    assembly.add(ring2);
    disposables.push(ring2Geo, ring2Mat);

    const ring3Geo = new THREE.TorusGeometry(2.72, 0.018, 16, 128);
    const ring3Mat = new THREE.MeshStandardMaterial({
      color: 0xa78bfa,
      emissive: 0x6d28d9,
      emissiveIntensity: 0.45,
      metalness: 0.78,
      roughness: 0.28,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.set(Math.PI * 0.15, -Math.PI * 0.4, 0);
    assembly.add(ring3);
    disposables.push(ring3Geo, ring3Mat);

    // 5. Machined radial bezel tick marks around outer orbit (InstancedMesh)
    const tickCount = 48;
    const tickGeo = new THREE.BoxGeometry(0.025, 0.025, 0.12);
    const tickMat = new THREE.MeshStandardMaterial({
      color: 0xa1a1aa,
      metalness: 0.85,
      roughness: 0.3,
    });
    const ticksMesh = new THREE.InstancedMesh(tickGeo, tickMat, tickCount);
    for (let i = 0; i < tickCount; i++) {
      const angle = (i / tickCount) * Math.PI * 2;
      const r = 2.52;
      const major = i % 6 === 0;
      _dummy.position.set(Math.cos(angle) * r, 0, Math.sin(angle) * r);
      _dummy.rotation.set(0, -angle + Math.PI / 2, 0);
      _dummy.scale.set(major ? 1.6 : 0.8, major ? 1.5 : 0.8, major ? 1.8 : 0.9);
      _dummy.updateMatrix();
      ticksMesh.setMatrixAt(i, _dummy.matrix);
      _color.setHex(major ? 0xc4b5fd : 0x52525b);
      ticksMesh.setColorAt(i, _color);
    }
    ticksMesh.instanceMatrix.needsUpdate = true;
    if (ticksMesh.instanceColor) ticksMesh.instanceColor.needsUpdate = true;
    ticksMesh.computeBoundingSphere();
    ring2.add(ticksMesh);
    disposables.push(tickGeo, tickMat);

    // 6. Orbiting quantum satellite nodes (InstancedMesh)
    const nodeCount = 12;
    const nodeGeo = new THREE.SphereGeometry(0.085, 16, 16);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x8b5cf6,
      emissiveIntensity: 0.8,
      metalness: 0.7,
      roughness: 0.2,
    });
    const nodesMesh = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    nodesMesh.frustumCulled = false;
    const nodeParams = Array.from({ length: nodeCount }, (_, i) => ({
      radius: i % 3 === 0 ? 1.85 : i % 3 === 1 ? 2.35 : 2.72,
      angle: (i / nodeCount) * Math.PI * 2,
      speed: (i % 2 === 0 ? 1 : -1) * (0.28 + (i % 4) * 0.08),
      tilt: i % 3 === 0 ? 0.65 : i % 3 === 1 ? -0.52 : 0.35,
      scale: 0.75 + (i % 3) * 0.35,
    }));
    assembly.add(nodesMesh);
    disposables.push(nodeGeo, nodeMat);

    // 7. Ambient floating neural/star dust field (InstancedMesh)
    const dustCount = 260;
    const dustGeo = new THREE.IcosahedronGeometry(0.022, 0);
    const dustMat = new THREE.MeshStandardMaterial({
      color: 0xd4d4d8,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.45,
      roughness: 0.6,
      metalness: 0.2,
    });
    const dustMesh = new THREE.InstancedMesh(dustGeo, dustMat, dustCount);
    for (let i = 0; i < dustCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = 3.2 + Math.random() * 6.5;
      _dummy.position.set(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi) * 0.75,
        radius * Math.sin(phi) * Math.sin(theta) - 1.5
      );
      const s = 0.55 + Math.random() * 1.1;
      _dummy.scale.setScalar(s);
      _dummy.rotation.set(Math.random() * 3, Math.random() * 3, 0);
      _dummy.updateMatrix();
      dustMesh.setMatrixAt(i, _dummy.matrix);
      _color.setHex(i % 4 === 0 ? 0xa78bfa : i % 3 === 0 ? 0xe4e4e7 : 0x52525b);
      dustMesh.setColorAt(i, _color);
    }
    dustMesh.instanceMatrix.needsUpdate = true;
    if (dustMesh.instanceColor) dustMesh.instanceColor.needsUpdate = true;
    dustMesh.computeBoundingSphere();
    scene.add(dustMesh);
    disposables.push(dustGeo, dustMat);

    // 8. Soft radial ambient glow disc grounded below the sculpture
    const glowTex = createGlowTexture();
    const glowGeo = new THREE.PlaneGeometry(7.2, 7.2);
    const glowMat = new THREE.MeshBasicMaterial({
      map: glowTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.85,
    });
    const glowPlane = new THREE.Mesh(glowGeo, glowMat);
    glowPlane.rotation.x = -Math.PI / 2;
    glowPlane.position.y = -2.85;
    rootGroup.add(glowPlane);
    disposables.push(glowTex, glowGeo, glowMat);

    // Pre-warm shaders once on real GPUs
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // --- Interactive pointer parallax & click-drag orbit state ---
    let pointerX = 0;
    let pointerY = 0;
    let isDragging = false;
    let lastDragX = 0;
    let lastDragY = 0;
    let targetYaw = 0.25;
    let targetPitch = 0.08;
    let currentYaw = targetYaw;
    let currentPitch = targetPitch;

    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((event.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      pointerX = THREE.MathUtils.clamp(nx, -1, 1);
      pointerY = THREE.MathUtils.clamp(ny, -1, 1);

      if (isDragging) {
        const dx = event.clientX - lastDragX;
        const dy = event.clientY - lastDragY;
        lastDragX = event.clientX;
        lastDragY = event.clientY;
        targetYaw += dx * 0.0075;
        targetPitch = THREE.MathUtils.clamp(targetPitch + dy * 0.0055, -0.85, 0.85);
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      isDragging = true;
      lastDragX = event.clientX;
      lastDragY = event.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Frame pacing helper (per threejs skill for software WebGL)
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const clock = new THREE.Clock();
    let elapsed = 0;

    const tick = () => {
      if (disposed) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      if (!prefersReducedMotion) {
        elapsed += delta;
      }

      // Smoothly position the sculpture: elevated center-right behind the corner portrait on desktop, centered when inspecting 3D
      const isWide = (container.clientWidth || window.innerWidth) >= 1024;
      const desiredX =
        offsetXRef.current && !inspectRef.current && isWide ? 1.55 : 0;
      const desiredY =
        inspectRef.current ? 0.05 : isWide ? 0.55 : 0.4;
      const desiredZ = inspectRef.current ? 6.15 : isWide ? 7.9 : 9.0;
      const desiredScale = inspectRef.current ? 1.08 : isWide ? 0.88 : 0.68;

      rootGroup.position.x = THREE.MathUtils.damp(
        rootGroup.position.x,
        desiredX,
        4.2,
        delta
      );
      rootGroup.position.y = THREE.MathUtils.damp(
        rootGroup.position.y,
        desiredY + Math.sin(elapsed * 0.9) * 0.14,
        4.2,
        delta
      );
      rootGroup.scale.setScalar(
        THREE.MathUtils.damp(rootGroup.scale.x, desiredScale, 4.2, delta)
      );
      camera.position.z = THREE.MathUtils.damp(
        camera.position.z,
        desiredZ,
        3.6,
        delta
      );

      // Gentle ambient drift + damped user parallax/drag
      if (!isDragging && !prefersReducedMotion) {
        targetYaw += delta * 0.16;
      }
      currentYaw = THREE.MathUtils.damp(
        currentYaw,
        targetYaw + pointerX * 0.28,
        4.8,
        delta
      );
      currentPitch = THREE.MathUtils.damp(
        currentPitch,
        targetPitch + pointerY * 0.16,
        4.8,
        delta
      );

      assembly.rotation.y = currentYaw;
      assembly.rotation.x = currentPitch;

      // Sub-component counter-rotations
      coreMesh.rotation.y = elapsed * 0.32;
      coreMesh.rotation.x = elapsed * 0.18;
      cageLines.rotation.y = -elapsed * 0.22;
      cageLines.rotation.z = elapsed * 0.12;
      nucleusMesh.rotation.y = elapsed * 0.7;

      ring1.rotation.z = elapsed * 0.28;
      ring2.rotation.y = -elapsed * 0.2;
      ring3.rotation.x = Math.PI * 0.15 + Math.sin(elapsed * 0.35) * 0.25;
      ring3.rotation.z = elapsed * 0.24;

      dustMesh.rotation.y = elapsed * 0.025;
      dustMesh.rotation.x = pointerY * 0.04;

      // Update orbiting satellite nodes without allocations
      for (let i = 0; i < nodeCount; i++) {
        const p = nodeParams[i];
        const a = p.angle + elapsed * p.speed;
        const x = Math.cos(a) * p.radius;
        const z = Math.sin(a) * p.radius;
        const y = Math.sin(a * 1.0 + i) * p.tilt * p.radius * 0.55;
        _dummy.position.set(x, y, z);
        _dummy.scale.setScalar(p.scale);
        _dummy.rotation.set(0, 0, 0);
        _dummy.updateMatrix();
        nodesMesh.setMatrixAt(i, _dummy.matrix);
      }
      nodesMesh.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);

      disposables.forEach((item) => item.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D quantum-neural geometric sculpture"
      className="w-full h-full cursor-grab active:cursor-grabbing"
    />
  );
}
