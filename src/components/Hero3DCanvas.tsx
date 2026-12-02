import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function createRoundedPolygonShape(points: [number, number][], radii: number[]): THREE.Shape {
  const shape = new THREE.Shape();
  const n = points.length;

  const corners = points.map((curr, i) => {
    const prev = points[(i - 1 + n) % n];
    const next = points[(i + 1) % n];

    const v1x = prev[0] - curr[0];
    const v1y = prev[1] - curr[1];
    const len1 = Math.hypot(v1x, v1y);

    const v2x = next[0] - curr[0];
    const v2y = next[1] - curr[1];
    const len2 = Math.hypot(v2x, v2y);

    const r = Math.min(radii[i] ?? 0, len1 * 0.45, len2 * 0.45);
    const start: [number, number] = [
      curr[0] + (v1x / len1) * r,
      curr[1] + (v1y / len1) * r,
    ];
    const end: [number, number] = [
      curr[0] + (v2x / len2) * r,
      curr[1] + (v2y / len2) * r,
    ];

    return { curr, start, end, r };
  });

  shape.moveTo(corners[0].start[0], corners[0].start[1]);
  for (let i = 0; i < n; i++) {
    const { curr, start, end, r } = corners[i];
    if (i > 0) {
      shape.lineTo(start[0], start[1]);
    }
    if (r > 0.001) {
      shape.quadraticCurveTo(curr[0], curr[1], end[0], end[1]);
    } else {
      shape.lineTo(curr[0], curr[1]);
    }
  }
  shape.closePath();
  return shape;
}

function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y++) {
      const v = 112 + Math.floor(Math.random() * 34);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(0, y, 512, 1);
    }
    for (let i = 0; i < 650; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const len = 30 + Math.random() * 140;
      const v = 90 + Math.floor(Math.random() * 75);
      ctx.strokeStyle = `rgba(${v},${v},${v},0.35)`;
      ctx.lineWidth = 0.8 + Math.random() * 1.2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + len, y + (Math.random() - 0.5) * 4);
      ctx.stroke();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(0.35, 0.35);
  return texture;
}

export const Hero3DCanvas: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2') || probe.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const getWidth = () => Math.max(container.clientWidth, 1);
    const getHeight = () => Math.max(container.clientHeight, 1);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setSize(getWidth(), getHeight());
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, getWidth() / getHeight(), 0.1, 100);
    camera.position.set(0, 0.1, 9.6);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Studio lighting rig: warm key reflections on bronze bevels + crisp rim light on obsidian edges
    const hemiLight = new THREE.HemisphereLight(0xf7e7d4, 0x0d0d12, 0.55);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf7dec0, 2.8);
    keyLight.position.set(5, 7, 7);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const warmFillLight = new THREE.PointLight(0xd99b66, 2.2, 22);
    warmFillLight.position.set(-4.5, 2.5, 5.5);
    scene.add(warmFillLight);

    // Dedicated rim light to catch the beveled edges of the #141416 matte obsidian piece
    const rimLight = new THREE.DirectionalLight(0xeccba5, 2.6);
    rimLight.position.set(-6, -4, -3.5);
    scene.add(rimLight);

    const backEdgeLight = new THREE.DirectionalLight(0xc9b49a, 1.9);
    backEdgeLight.position.set(6, -5, -4);
    scene.add(backEdgeLight);

    // -----------------------------------------------------------------
    // SOLVENTE HEXAGONAL "S" SCULPTURE (TWO INTERLOCKING BEVELED RIBBONS)
    // -----------------------------------------------------------------
    const brushedTexture = createBrushedMetalTexture();
    brushedTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();

    // 1. Pieza Externa / Superior — Bronce cepillado metálico cálido #C68B59
    const bronzeMaterial = new THREE.MeshStandardMaterial({
      color: 0xc68b59,
      metalness: 0.88,
      roughness: 0.28,
      bumpMap: brushedTexture,
      bumpScale: 0.012,
      roughnessMap: brushedTexture,
      envMapIntensity: 1.35,
    });

    // 2. Pieza Interna / Inferior — Negro obsidiana mate #141416 con sutil reflejo en biseles
    const obsidianMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x141416,
      metalness: 0.35,
      roughness: 0.55,
      clearcoat: 0.28,
      clearcoatRoughness: 0.32,
      bumpMap: brushedTexture,
      bumpScale: 0.008,
      envMapIntensity: 1.25,
    });

    // Coordenadas exactas para un contenedor hexagonal vertical (vértices arriba y abajo)
    // D = 1.95, H_apex = 2.85, H_corner = 1.55, w = 0.55, g_center = 0.36
    const bronzePoints: [number, number][] = [
      [1.95, 0.78],    // 0: Corte inferior derecho del extremo abierto superior
      [1.95, 1.55],    // 1: Esquina exterior derecha superior
      [0.0, 2.85],     // 2: Vértice hexagonal superior
      [-1.95, 1.55],   // 3: Esquina exterior izquierda superior
      [-1.95, 0.422],  // 4: Base del tramo vertical izquierdo antes de girar a diagonal
      [0.58, -1.264],  // 5: Extremo inferior de la rama diagonal central
      [0.885, -0.806], // 6: Extremo superior de la rama diagonal central (corte perpendicular limpio)
      [-1.4, 0.717],   // 7: Codo interior inferior izquierdo
      [-1.4, 1.255],   // 8: Esquina interior izquierda superior
      [0.0, 2.188],    // 9: Vértice interior superior
      [1.68, 1.069],   // 10: Corte interior del extremo abierto superior derecho
    ];

    const bronzeRadii = [
      0.06, // 0: tip bottom-right
      0.24, // 1: outer upper-right corner
      0.28, // 2: outer top apex
      0.28, // 3: outer upper-left corner
      0.28, // 4: outer left-to-diagonal bend
      0.08, // 5: center diag tip bottom
      0.08, // 6: center diag tip top
      0.22, // 7: inner left bend
      0.20, // 8: inner upper-left corner
      0.20, // 9: inner top apex
      0.06, // 10: tip inner
    ];

    // Pieza 2: Simétrica invertida por rotación de 180° (-x, -y) manteniendo gap negativo constante
    const obsidianPoints: [number, number][] = bronzePoints.map(([x, y]) => [-x, -y]);
    const obsidianRadii = [...bronzeRadii];

    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 0.54,
      bevelEnabled: true,
      bevelThickness: 0.085,
      bevelSize: 0.07,
      bevelSegments: 6,
      curveSegments: 24,
    };

    const bronzeShape = createRoundedPolygonShape(bronzePoints, bronzeRadii);
    const bronzeGeometry = new THREE.ExtrudeGeometry(bronzeShape, extrudeSettings);
    bronzeGeometry.translate(0, 0, -extrudeSettings.depth! / 2);
    bronzeGeometry.computeVertexNormals();

    const obsidianShape = createRoundedPolygonShape(obsidianPoints, obsidianRadii);
    const obsidianGeometry = new THREE.ExtrudeGeometry(obsidianShape, extrudeSettings);
    obsidianGeometry.translate(0, 0, -extrudeSettings.depth! / 2);
    obsidianGeometry.computeVertexNormals();

    const bronzeMesh = new THREE.Mesh(bronzeGeometry, bronzeMaterial);
    const obsidianMesh = new THREE.Mesh(obsidianGeometry, obsidianMaterial);
    if (!isSoftwareGl) {
      bronzeMesh.castShadow = true;
      bronzeMesh.receiveShadow = true;
      obsidianMesh.castShadow = true;
      obsidianMesh.receiveShadow = true;
    }

    const emblemGroup = new THREE.Group();
    emblemGroup.add(bronzeMesh);
    emblemGroup.add(obsidianMesh);
    emblemGroup.scale.setScalar(0.95);
    scene.add(emblemGroup);

    // Partículas sutiles bronce alrededor de la escultura (sin invadir la columna izquierda)
    const particlesCount = 65;
    const posArray = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 2.6 + Math.random() * 2.4;
      posArray[i * 3] = Math.cos(angle) * radius;
      posArray[i * 3 + 1] = (Math.random() - 0.5) * 6.2;
      posArray[i * 3 + 2] = (Math.random() - 0.5) * 3.5;
    }
    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMat = new THREE.PointsMaterial({
      size: 0.048,
      color: 0xdfac73,
      transparent: true,
      opacity: 0.55,
    });
    const particlesMesh = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particlesMesh);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let pointerX = 0;
    let pointerY = 0;
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      pointerX = THREE.MathUtils.clamp(nx, -1.5, 1.5);
      pointerY = THREE.MathUtils.clamp(ny, -1.5, 1.5);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      const w = getWidth();
      const h = getHeight();
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let disposed = false;
    let frameId = 0;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync && gl.deleteSync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const animate = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // Rotación suave que exhibe la profundidad biselada + respuesta fluida al cursor
      const targetRotY = Math.sin(elapsed * 0.55) * 0.34 + pointerX * 0.32;
      const targetRotX = Math.cos(elapsed * 0.45) * 0.1 + pointerY * 0.22;

      emblemGroup.rotation.y = THREE.MathUtils.damp(emblemGroup.rotation.y, targetRotY, 4.5, delta);
      emblemGroup.rotation.x = THREE.MathUtils.damp(emblemGroup.rotation.x, targetRotX, 4.5, delta);
      emblemGroup.position.y = Math.sin(elapsed * 1.15) * 0.14;

      particlesMesh.rotation.y = elapsed * 0.04;

      renderer.render(scene, camera);
      if (isSoftwareGl) {
        afterDraw(animate);
      } else {
        frameId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      resizeObserver.disconnect();

      bronzeGeometry.dispose();
      obsidianGeometry.dispose();
      particlesGeo.dispose();
      bronzeMaterial.dispose();
      obsidianMaterial.dispose();
      particlesMat.dispose();
      brushedTexture.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} id="hero-3d-canvas" className="w-full h-full relative" />;
};
