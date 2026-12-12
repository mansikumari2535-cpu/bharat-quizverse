import { useEffect, useRef, useState } from 'react';
import { Box, Image as ImageIcon } from 'lucide-react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { UI_COPY, t } from '../data/translations';
import type { Lang } from '../types/bharat';
import { HeritageVisual } from './HeritageVisual';

type ThemePreset = 'saffron' | 'peacock' | 'royal';

interface Heritage3DShowcaseProps {
  lang: Lang;
}

const THEME_CONFIG: Record<
  ThemePreset,
  {
    bgHex: number;
    fogHex: number;
    swatch: string;
    primaryHex: number;
    secondaryHex: number;
    petalHex: number;
    plinthHex: number;
    rimHex: number;
    gemColors: number[];
  }
> = {
  saffron: {
    bgHex: 0x0f1f44,
    fogHex: 0x0f1f44,
    swatch: '#F97316',
    primaryHex: 0xf59e0b,
    secondaryHex: 0x14b8a6,
    petalHex: 0xf97316,
    plinthHex: 0x1e3a8a,
    rimHex: 0xfde68a,
    gemColors: [0xf97316, 0x14b8a6, 0xf59e0b, 0xec4899, 0x38bdf8],
  },
  peacock: {
    bgHex: 0x0a2736,
    fogHex: 0x0a2736,
    swatch: '#14B8A6',
    primaryHex: 0x14b8a6,
    secondaryHex: 0xfbbf24,
    petalHex: 0x0284c7,
    plinthHex: 0x0f766e,
    rimHex: 0x6ee7b7,
    gemColors: [0x14b8a6, 0x38bdf8, 0xfbbf24, 0x10b981, 0xa855f7],
  },
  royal: {
    bgHex: 0x2a1038,
    fogHex: 0x2a1038,
    swatch: '#EC4899',
    primaryHex: 0xec4899,
    secondaryHex: 0xf59e0b,
    petalHex: 0xc026d3,
    plinthHex: 0x4c1d95,
    rimHex: 0xfbcfe8,
    gemColors: [0xec4899, 0xa855f7, 0xf59e0b, 0xf43f5e, 0x38bdf8],
  },
};

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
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

function createPetalGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.24, 0.2, 0.28, 0.72, 0, 1.05);
  shape.bezierCurveTo(-0.28, 0.72, -0.24, 0.2, 0, 0);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 2,
    curveSegments: 12,
  });
  geo.center();
  return geo;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 62);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.52)');
    grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.22)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function Heritage3DShowcase({ lang }: Heritage3DShowcaseProps) {
  const [viewMode, setViewMode] = useState<'3d' | 'photo'>('3d');
  const [theme, setTheme] = useState<ThemePreset>('saffron');
  const mountRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef<ThemePreset>(theme);
  themeRef.current = theme;

  const updateMaterialsRef = useRef<((preset: ThemePreset) => void) | null>(null);

  useEffect(() => {
    updateMaterialsRef.current?.(theme);
  }, [theme]);

  useEffect(() => {
    if (viewMode !== '3d') return;
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();
    const initialTheme = THEME_CONFIG[themeRef.current];

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(initialTheme.bgHex);
    scene.fog = new THREE.FogExp2(initialTheme.fogHex, 0.055);

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 360;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 1.85, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    // 3-Point Colorful Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xfef3c7, 0x1e3a8a, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.1);
    keyLight.position.set(4.5, 6.5, 4.5);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x38bdf8, 6, 18, 1.5);
    rimLight.position.set(-4.2, 2.8, -3.5);
    scene.add(rimLight);

    const warmAccentLight = new THREE.PointLight(0xf97316, 5, 16, 1.5);
    warmAccentLight.position.set(3.8, 1.2, -2.5);
    scene.add(warmAccentLight);

    // Controls: Orbit without hijacking page scroll
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = Math.PI * 0.22;
    controls.maxPolarAngle = Math.PI * 0.56;
    controls.target.set(0, 0.55, 0);
    controls.update();

    // Shared disposable tracker
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    // Ground Contact Shadow Plane
    const shadowTex = createContactShadowTexture();
    textures.push(shadowTex);
    const shadowPlaneGeo = new THREE.PlaneGeometry(4.4, 4.4);
    geometries.push(shadowPlaneGeo);
    const shadowPlaneMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.7,
    });
    materials.push(shadowPlaneMat);
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.25;
    scene.add(shadowPlane);

    // Materials for procedural heritage monument
    const goldMat = new THREE.MeshPhysicalMaterial({
      color: initialTheme.primaryHex,
      metalness: 0.88,
      roughness: 0.18,
      clearcoat: 0.7,
      clearcoatRoughness: 0.12,
    });
    const tealMat = new THREE.MeshPhysicalMaterial({
      color: initialTheme.secondaryHex,
      metalness: 0.55,
      roughness: 0.26,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
    });
    const petalMat = new THREE.MeshStandardMaterial({
      color: initialTheme.petalHex,
      metalness: 0.32,
      roughness: 0.34,
    });
    const plinthMat = new THREE.MeshStandardMaterial({
      color: initialTheme.plinthHex,
      metalness: 0.2,
      roughness: 0.62,
    });
    const rimTrimMat = new THREE.MeshStandardMaterial({
      color: initialTheme.rimHex,
      metalness: 0.75,
      roughness: 0.22,
    });
    materials.push(goldMat, tealMat, petalMat, plinthMat, rimTrimMat);

    // Composite 3D Sculpture Group (bottom-center grounded on plinth)
    const monumentGroup = new THREE.Group();
    scene.add(monumentGroup);

    // 1. Stepped Octagonal Pedestal (3 tiers)
    const tier1Geo = new THREE.CylinderGeometry(1.65, 1.85, 0.24, 8);
    const tier2Geo = new THREE.CylinderGeometry(1.32, 1.48, 0.22, 8);
    const tier3Geo = new THREE.CylinderGeometry(0.95, 1.1, 0.2, 16);
    geometries.push(tier1Geo, tier2Geo, tier3Geo);

    const tier1 = new THREE.Mesh(tier1Geo, plinthMat);
    tier1.position.y = -1.13;
    tier1.receiveShadow = true;

    const tier2 = new THREE.Mesh(tier2Geo, rimTrimMat);
    tier2.position.y = -0.9;
    tier2.castShadow = true;
    tier2.receiveShadow = true;

    const tier3 = new THREE.Mesh(tier3Geo, plinthMat);
    tier3.position.y = -0.69;
    tier3.castShadow = true;

    monumentGroup.add(tier1, tier2, tier3);

    // 2. Sculpted 12-Petal Lotus Crown
    const lotusGroup = new THREE.Group();
    lotusGroup.position.y = -0.58;
    const petalGeo = createPetalGeometry();
    geometries.push(petalGeo);

    const petalCount = 12;
    for (let i = 0; i < petalCount; i += 1) {
      const angle = (i / petalCount) * Math.PI * 2;
      const petal = new THREE.Mesh(petalGeo, i % 2 === 0 ? petalMat : goldMat);
      petal.scale.set(0.68, 0.68, 0.68);
      petal.position.set(Math.cos(angle) * 0.76, 0.16, Math.sin(angle) * 0.76);
      petal.rotation.y = -angle + Math.PI / 2;
      petal.rotation.x = Math.PI * 0.3;
      petal.castShadow = true;
      lotusGroup.add(petal);
    }
    monumentGroup.add(lotusGroup);

    // 3. Central Rotating 24-Spoke Heritage Chakra
    const chakraGroup = new THREE.Group();
    chakraGroup.position.y = 0.72;
    monumentGroup.add(chakraGroup);

    const outerTorusGeo = new THREE.TorusGeometry(1.18, 0.08, 18, 64);
    const innerTorusGeo = new THREE.TorusGeometry(0.94, 0.045, 14, 48);
    const hubGeo = new THREE.SphereGeometry(0.24, 24, 24);
    const spokeGeo = new THREE.CylinderGeometry(0.022, 0.032, 1.02, 8);
    const tipBeadGeo = new THREE.SphereGeometry(0.042, 10, 10);
    geometries.push(outerTorusGeo, innerTorusGeo, hubGeo, spokeGeo, tipBeadGeo);

    const outerTorus = new THREE.Mesh(outerTorusGeo, goldMat);
    outerTorus.castShadow = true;
    const innerTorus = new THREE.Mesh(innerTorusGeo, tealMat);
    const hubMesh = new THREE.Mesh(hubGeo, petalMat);
    chakraGroup.add(outerTorus, innerTorus, hubMesh);

    const spokeCount = 24;
    for (let i = 0; i < spokeCount; i += 1) {
      const theta = (i / spokeCount) * Math.PI * 2;
      const spoke = new THREE.Mesh(spokeGeo, i % 2 === 0 ? goldMat : rimTrimMat);
      spoke.position.set(Math.cos(theta) * 0.52, Math.sin(theta) * 0.52, 0);
      spoke.rotation.z = theta - Math.PI / 2;
      chakraGroup.add(spoke);

      const bead = new THREE.Mesh(tipBeadGeo, tealMat);
      bead.position.set(Math.cos(theta) * 1.18, Math.sin(theta) * 1.18, 0);
      chakraGroup.add(bead);
    }

    // 4. Tilted Celestial Astrolabe Ring
    const astrolabeGeo = new THREE.TorusGeometry(1.52, 0.035, 14, 64);
    geometries.push(astrolabeGeo);
    const astrolabeMesh = new THREE.Mesh(astrolabeGeo, tealMat);
    astrolabeMesh.position.y = 0.72;
    astrolabeMesh.rotation.set(Math.PI * 0.32, Math.PI * 0.14, 0);
    monumentGroup.add(astrolabeMesh);

    // 5. Orbiting Colorful Jewel Polyhedrons (InstancedMesh)
    const gemCount = 18;
    const gemGeo = new THREE.OctahedronGeometry(0.095, 0);
    geometries.push(gemGeo);
    const gemMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.3,
      roughness: 0.12,
      clearcoat: 1.0,
    });
    materials.push(gemMat);

    const gemsInstanced = new THREE.InstancedMesh(gemGeo, gemMat, gemCount);
    gemsInstanced.frustumCulled = false;
    const dummy = new THREE.Object3D();
    const gemColor = new THREE.Color();

    const applyGemColors = (palette: number[]) => {
      for (let i = 0; i < gemCount; i += 1) {
        gemColor.setHex(palette[i % palette.length]);
        gemsInstanced.setColorAt(i, gemColor);
      }
      if (gemsInstanced.instanceColor) {
        gemsInstanced.instanceColor.needsUpdate = true;
      }
    };
    applyGemColors(initialTheme.gemColors);
    scene.add(gemsInstanced);

    const updateThemeMaterials = (preset: ThemePreset) => {
      const cfg = THEME_CONFIG[preset];
      scene.background = new THREE.Color(cfg.bgHex);
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.setHex(cfg.fogHex);
      }
      goldMat.color.setHex(cfg.primaryHex);
      tealMat.color.setHex(cfg.secondaryHex);
      petalMat.color.setHex(cfg.petalHex);
      plinthMat.color.setHex(cfg.plinthHex);
      rimTrimMat.color.setHex(cfg.rimHex);
      applyGemColors(cfg.gemColors);
    };
    updateMaterialsRef.current = updateThemeMaterials;

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    const startTimeMs = performance.now();

    const updateScene = (elapsed: number) => {
      const motionScale = prefersReducedMotion ? 0 : 1;
      chakraGroup.rotation.y = Math.sin(elapsed * 0.45) * 0.22 * motionScale;
      chakraGroup.rotation.z = elapsed * 0.22 * motionScale;
      lotusGroup.rotation.y = -elapsed * 0.14 * motionScale;
      astrolabeMesh.rotation.z = elapsed * 0.35 * motionScale;
      astrolabeMesh.rotation.y = Math.PI * 0.14 + Math.cos(elapsed * 0.4) * 0.18 * motionScale;

      for (let i = 0; i < gemCount; i += 1) {
        const orbitAngle = (i / gemCount) * Math.PI * 2 + elapsed * 0.28 * motionScale;
        const radius = 2.05 + Math.sin(i * 1.7 + elapsed * 0.8) * 0.16;
        const y = 0.68 + Math.sin(orbitAngle * 2 + elapsed * 0.9) * 0.42;
        dummy.position.set(Math.cos(orbitAngle) * radius, y, Math.sin(orbitAngle) * radius);
        dummy.rotation.set(elapsed * 0.9 + i, elapsed * 0.7 + i, 0);
        const s = 0.82 + ((i % 3) * 0.16);
        dummy.scale.setScalar(s);
        dummy.updateMatrix();
        gemsInstanced.setMatrixAt(i, dummy.matrix);
      }
      gemsInstanced.instanceMatrix.needsUpdate = true;
      controls.update();
    };

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const elapsed = (performance.now() - startTimeMs) / 1000;
      updateScene(elapsed);
      renderer.render(scene, camera);
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 520;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);
    tick();

    return () => {
      disposed = true;
      updateMaterialsRef.current = null;
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      controls.dispose();
      envTex.dispose();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [viewMode]);

  const themeOptions: Array<{ id: ThemePreset; label: string; swatch: string }> = [
    { id: 'saffron', label: t(UI_COPY.hero.themeLabels.saffron, lang), swatch: '#F97316' },
    { id: 'peacock', label: t(UI_COPY.hero.themeLabels.peacock, lang), swatch: '#14B8A6' },
    { id: 'royal', label: t(UI_COPY.hero.themeLabels.royal, lang), swatch: '#EC4899' },
  ];

  return (
    <div className="relative flex h-full min-h-[320px] flex-col overflow-hidden rounded-2xl border border-indigo-200/80 bg-[#0F1F44] shadow-xl lg:min-h-[380px]">
      {/* Viewport Area */}
      <div className="relative flex-1">
        {viewMode === '3d' ? (
          <div
            ref={mountRef}
            aria-label={t(UI_COPY.hero.showcase3dLabel, lang)}
            className="h-full min-h-[280px] w-full cursor-grab active:cursor-grabbing lg:min-h-[340px]"
          />
        ) : (
          <HeritageVisual
            image="/src/assets/images/hero_india_heritage_1795925508911.jpg"
            alt={t(UI_COPY.hero.heroImageAlt, lang)}
            motif="india-heritage"
            aspectClass="h-full min-h-[280px] lg:min-h-[340px]"
          />
        )}

        {/* Top-left minimal caption */}
        <div className="pointer-events-none absolute top-3 left-3 rounded-lg bg-[#091730]/80 px-3 py-1.5 text-xs font-medium text-amber-200">
          {viewMode === '3d'
            ? t(UI_COPY.hero.showcaseDragHint, lang)
            : t(UI_COPY.hero.showcasePhotoLabel, lang)}
        </div>
      </div>

      {/* Compact Bottom Control Dock (solid surface, zero backdrop-blur over WebGL) */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#091730] px-4 py-2.5">
        <div
          role="tablist"
          aria-label={lang === 'hi' ? 'दृश्य मोड' : 'Showcase view mode'}
          className="inline-flex items-center gap-1 rounded-lg bg-[#13294B] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === '3d'}
            onClick={() => setViewMode('3d')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
              viewMode === '3d'
                ? 'bg-[#F97316] text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Box className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t(UI_COPY.hero.showcase3dLabel, lang)}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'photo'}
            onClick={() => setViewMode('photo')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
              viewMode === 'photo'
                ? 'bg-[#14B8A6] text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t(UI_COPY.hero.showcasePhotoLabel, lang)}</span>
          </button>
        </div>

        {viewMode === '3d' ? (
          <div className="flex items-center gap-2">
            {themeOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTheme(opt.id)}
                title={opt.label}
                aria-label={opt.label}
                aria-pressed={theme === opt.id}
                className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-semibold transition-all whitespace-nowrap ${
                  theme === opt.id
                    ? 'bg-white text-[#091730] ring-2 ring-amber-300'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: opt.swatch }}
                  aria-hidden="true"
                />
                <span className="hidden sm:inline">{opt.label}</span>
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
