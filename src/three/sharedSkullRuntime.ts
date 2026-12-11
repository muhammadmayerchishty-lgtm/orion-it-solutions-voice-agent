import type * as ThreeNamespace from 'three';
import { setHeroCanvasVisible } from '../lib/webglCoordinator';
import {
  buildProceduralSkull,
  disposeObjectHierarchy,
  prepareLoadedSkullModel,
  type ProceduralSkullResult,
} from './skullProcedural';

export type SkullSlotName = 'hero' | 'services';
export type ServicesPanelIndex = 0 | 1 | 2 | 3;

interface SlotRegistration {
  hostEl: HTMLElement | null;
  visible: boolean;
  ratio: number;
}

const slotState: Record<SkullSlotName, SlotRegistration> = {
  hero: { hostEl: null, visible: false, ratio: 0 },
  services: { hostEl: null, visible: false, ratio: 0 },
};

let heroDiveProgress = 0;
let servicesPanelIndex: ServicesPanelIndex = 0;

export function setHeroDiveProgress(progress: number): void {
  heroDiveProgress = Math.max(0, Math.min(1, progress));
}

export function setServicesSkullPanel(panelIndex: ServicesPanelIndex): void {
  servicesPanelIndex = panelIndex;
}

export function detectWebglAvailability(): { available: boolean; isSoftwareGl: boolean } {
  if (typeof document === 'undefined') {
    return { available: false, isSoftwareGl: true };
  }
  try {
    const probeCanvas = document.createElement('canvas');
    const gl =
      (probeCanvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (probeCanvas.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) {
      return { available: false, isSoftwareGl: true };
    }
    const debugExt = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = String(
      gl.getParameter(debugExt ? debugExt.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || ''
    );
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr);
    return { available: true, isSoftwareGl };
  } catch {
    return { available: false, isSoftwareGl: true };
  }
}

interface SkullRuntime {
  mountSlot: (slot: SkullSlotName, hostEl: HTMLElement | null) => void;
  setSlotVisibility: (slot: SkullSlotName, visible: boolean, ratio?: number) => void;
  resizeSlot: (slot: SkullSlotName) => void;
  dispose: () => void;
}

let runtimePromise: Promise<SkullRuntime | null> | null = null;
let runtimeInstance: SkullRuntime | null = null;
let activeConsumers = 0;
const contextLostListeners = new Set<() => void>();

export function subscribeSkullContextLost(cb: () => void): () => void {
  contextLostListeners.add(cb);
  return () => {
    contextLostListeners.delete(cb);
  };
}

async function createSharedSkullRuntime(): Promise<SkullRuntime | null> {
  const { available, isSoftwareGl } = detectWebglAvailability();
  if (!available) return null;

  const [THREE, { RoomEnvironment }, { GLTFLoader }] = await Promise.all([
    import('three'),
    import('three/examples/jsm/environments/RoomEnvironment.js'),
    import('three/examples/jsm/loaders/GLTFLoader.js'),
  ]);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    alpha: true,
    powerPreference: 'high-performance',
  });

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));

  const domCanvas = renderer.domElement;
  domCanvas.style.width = '100%';
  domCanvas.style.height = '100%';
  domCanvas.style.display = 'block';
  domCanvas.style.pointerEvents = 'none';
  domCanvas.setAttribute('aria-hidden', 'true');

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x030304, 0.185);

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  const envRenderTarget = pmremGenerator.fromScene(roomEnv, 0.04);
  scene.environment = envRenderTarget.texture;
  roomEnv.dispose();
  pmremGenerator.dispose();

  const skullPivot = new THREE.Group();
  scene.add(skullPivot);

  const camera = new THREE.PerspectiveCamera(36, 16 / 9, 0.1, 40);

  // High-Contrast Horror Cinema Lighting: deep black shadow, cold rim & scorching red under/profile lights
  const hemiLight = new THREE.HemisphereLight(0x88aae0, 0x220105, 0.16);
  scene.add(hemiLight);

  const overheadSpot = new THREE.SpotLight(0xe4efff, 28, 19, Math.PI * 0.23, 0.85, 1.35);
  overheadSpot.position.set(0.35, 5.2, 2.2);
  overheadSpot.target.position.set(0, -0.25, 0.15);
  scene.add(overheadSpot.target);
  scene.add(overheadSpot);

  const coldRimLeft = new THREE.DirectionalLight(0xd6e8ff, 3.4);
  coldRimLeft.position.set(-4.3, 3.8, -3.4);
  scene.add(coldRimLeft);

  const coldRimRight = new THREE.DirectionalLight(0x9bc4f4, 2.6);
  coldRimRight.position.set(4.3, 3.2, -3.4);
  scene.add(coldRimRight);

  const softRedBehind = new THREE.PointLight(0xc4121c, 22.0, 19, 1.35);
  softRedBehind.position.set(0, 0.1, -2.5);
  scene.add(softRedBehind);

  const redUnderLight = new THREE.PointLight(0xff2a36, 16.0, 15, 1.4);
  redUnderLight.position.set(0, -2.55, 2.15);
  scene.add(redUnderLight);

  const redJawSpot = new THREE.SpotLight(0xc4121c, 15.0, 15, Math.PI * 0.34, 0.9, 1.4);
  redJawSpot.position.set(0, -3.2, 1.95);
  redJawSpot.target.position.set(0, -0.45, 0.2);
  scene.add(redJawSpot.target);
  scene.add(redJawSpot);

  const redProfileRimLight = new THREE.DirectionalLight(0xff2a36, 1.2);
  redProfileRimLight.position.set(-4.6, 1.4, -2.2);
  scene.add(redProfileRimLight);

  const skullMouseGroup = new THREE.Group();
  skullPivot.add(skullMouseGroup);

  const skullFloatGroup = new THREE.Group();
  skullMouseGroup.add(skullFloatGroup);

  // Build existing hyper-realistic procedural SDF skull immediately
  let currentSkull: ProceduralSkullResult = buildProceduralSkull(THREE);
  skullFloatGroup.add(currentSkull.group);

  // Floating 3D ash & crimson horror embers
  const emberCount = isSoftwareGl ? 60 : 150;
  const emberPositions = new Float32Array(emberCount * 3);
  const emberColors = new Float32Array(emberCount * 3);
  const emberSpeeds = new Float32Array(emberCount);

  let seed = 7919;
  const nextRand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < emberCount; i++) {
    emberPositions[i * 3] = (nextRand() - 0.5) * 6.4;
    emberPositions[i * 3 + 1] = -2.4 + nextRand() * 4.6;
    emberPositions[i * 3 + 2] = -2.2 + nextRand() * 3.8;
    emberSpeeds[i] = 0.14 + nextRand() * 0.34;

    const isCrimson = nextRand() < 0.65;
    if (isCrimson) {
      emberColors[i * 3] = 0.92;
      emberColors[i * 3 + 1] = 0.14;
      emberColors[i * 3 + 2] = 0.18;
    } else {
      emberColors[i * 3] = 0.86;
      emberColors[i * 3 + 1] = 0.83;
      emberColors[i * 3 + 2] = 0.78;
    }
  }

  const emberGeo = new THREE.BufferGeometry();
  const emberPosAttr = new THREE.BufferAttribute(emberPositions, 3);
  emberGeo.setAttribute('position', emberPosAttr);
  emberGeo.setAttribute('color', new THREE.BufferAttribute(emberColors, 3));

  const emberCanvas = document.createElement('canvas');
  emberCanvas.width = 32;
  emberCanvas.height = 32;
  const eCtx = emberCanvas.getContext('2d');
  if (eCtx) {
    const eGrad = eCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
    eGrad.addColorStop(0, 'rgba(255,255,255,1)');
    eGrad.addColorStop(0.35, 'rgba(255,255,255,0.55)');
    eGrad.addColorStop(1, 'rgba(255,255,255,0)');
    eCtx.fillStyle = eGrad;
    eCtx.fillRect(0, 0, 32, 32);
  }
  const emberSpriteTex = new THREE.CanvasTexture(emberCanvas);
  emberSpriteTex.colorSpace = THREE.SRGBColorSpace;

  const emberMat = new THREE.PointsMaterial({
    size: 0.065,
    map: emberSpriteTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const emberPoints = new THREE.Points(emberGeo, emberMat);
  scene.add(emberPoints);

  let disposed = false;

  // Optional /models/skull.glb load via GLTFLoader (no DRACO, never throw)
  const tryLoadExternalSkull = async () => {
    try {
      const response = await fetch('/models/skull.glb', { cache: 'force-cache' });
      if (!response.ok || disposed) return;
      const contentType = (response.headers.get('content-type') || '').toLowerCase();
      if (contentType.includes('text/html')) return;

      const buffer = await response.arrayBuffer();
      if (disposed || buffer.byteLength < 12) return;

      const view = new DataView(buffer);
      const magic = view.getUint32(0, true);
      const firstByte = view.getUint8(0);
      const looksLikeGlb = magic === 0x46546c67 || firstByte === 0x7b;
      if (!looksLikeGlb) return;

      const loader = new GLTFLoader();
      const gltf = await loader.parseAsync(buffer, '/models/');
      if (disposed || !gltf?.scene) return;

      const prepared = prepareLoadedSkullModel(THREE, gltf.scene);
      if (disposed) {
        disposeObjectHierarchy(prepared.group, prepared.textures);
        return;
      }

      const previous = currentSkull;
      skullFloatGroup.remove(previous.group);
      disposeObjectHierarchy(previous.group, previous.textures);

      currentSkull = prepared;
      skullFloatGroup.add(currentSkull.group);
    } catch {
      // Keep procedural anatomical skull seamlessly
    }
  };
  void tryLoadExternalSkull();

  let activeSlot: SkullSlotName | null = null;
  let rafId = 0;
  let timerId = 0;
  let loopActive = false;
  let isTabVisible = !document.hidden;
  let contextLost = false;

  const responsiveState = {
    baseY: -0.64,
    baseScale: 1.44,
    baseCamX: 0,
    baseCamY: 0.18,
    baseCamZ: 4.55,
    baseLookY: -0.28,
  };

  const applyCameraSizeForHost = (slot: SkullSlotName, hostEl: HTMLElement) => {
    const safeW = Math.max(hostEl.clientWidth, 1);
    const safeH = Math.max(hostEl.clientHeight, 1);
    const aspect = safeW / safeH;
    camera.aspect = aspect;

    if (slot === 'hero') {
      if (aspect < 0.85) {
        const mobileFactor = THREE.MathUtils.clamp(aspect / 0.85, 0.52, 0.86);
        responsiveState.baseScale = 1.18 * mobileFactor;
        responsiveState.baseY = -0.84;
        responsiveState.baseCamX = 0;
        responsiveState.baseCamY = 0.14;
        responsiveState.baseCamZ = 6.25;
        responsiveState.baseLookY = -0.34;
      } else if (aspect < 1.15) {
        responsiveState.baseScale = 1.06;
        responsiveState.baseY = -0.72;
        responsiveState.baseCamX = 0;
        responsiveState.baseCamY = 0.16;
        responsiveState.baseCamZ = 5.25;
        responsiveState.baseLookY = -0.3;
      } else {
        responsiveState.baseScale = 1.44;
        responsiveState.baseY = -0.64;
        responsiveState.baseCamX = 0;
        responsiveState.baseCamY = 0.18;
        responsiveState.baseCamZ = 4.55;
        responsiveState.baseLookY = -0.28;
      }
    } else {
      // 'services' sticky split stage: cleanly centered skull
      if (aspect < 0.9) {
        responsiveState.baseScale = 0.98;
        responsiveState.baseY = -0.14;
        responsiveState.baseCamX = 0;
        responsiveState.baseCamY = 0.04;
        responsiveState.baseCamZ = 4.9;
        responsiveState.baseLookY = -0.18;
      } else if (aspect < 1.25) {
        responsiveState.baseScale = 1.16;
        responsiveState.baseY = -0.14;
        responsiveState.baseCamX = 0;
        responsiveState.baseCamY = 0.05;
        responsiveState.baseCamZ = 4.45;
        responsiveState.baseLookY = -0.18;
      } else {
        responsiveState.baseScale = 1.28;
        responsiveState.baseY = -0.16;
        responsiveState.baseCamX = 0;
        responsiveState.baseCamY = 0.06;
        responsiveState.baseCamZ = 4.35;
        responsiveState.baseLookY = -0.18;
      }
    }

    skullPivot.position.set(0, responsiveState.baseY, 0);
    skullPivot.scale.setScalar(responsiveState.baseScale);
    camera.updateProjectionMatrix();
    renderer.setSize(safeW, safeH, false);
  };

  if (!isSoftwareGl) {
    renderer.compile(scene, camera);
  }

  const MAX_ROT_RAD = THREE.MathUtils.degToRad(12);
  let targetMouseX = 0;
  let targetMouseY = 0;
  let currentRotX = 0;
  let currentRotY = 0;
  let currentJawRot = 0.045;
  let currentServicesLift = 0;
  let currentEyeGlow = 1.35;
  let currentRimIntensity = 1.2;
  let elapsedSeconds = 0;
  let lastFrameMs = performance.now();

  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
    const ny = -(e.clientY / Math.max(window.innerHeight, 1)) * 2 + 1;
    targetMouseX = THREE.MathUtils.clamp(nx, -1, 1);
    targetMouseY = THREE.MathUtils.clamp(ny, -1, 1);
  };

  const cancelPendingFrames = () => {
    loopActive = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (timerId) {
      window.clearTimeout(timerId);
      timerId = 0;
    }
  };

  const scheduleSoftwareDraw = (cb: () => void) => {
    try {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed || !loopActive) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (status === gl.UNSIGNALED) {
            timerId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            timerId = window.setTimeout(cb, 80);
          }
        };
        timerId = window.setTimeout(poll, 5);
        return;
      }
    } catch {
      // Fall through for WebGL1
    }
    timerId = window.setTimeout(cb, 80);
  };

  const tick = () => {
    if (disposed || !loopActive || !activeSlot) return;

    const now = performance.now();
    const delta = Math.min((now - lastFrameMs) / 1000, 0.1);
    lastFrameMs = now;
    elapsedSeconds += delta;

    const breathPhase = elapsedSeconds * 0.82;
    skullFloatGroup.position.y = Math.sin(breathPhase) * 0.055;
    skullFloatGroup.rotation.z = Math.sin(elapsedSeconds * 0.48) * 0.015;
    skullFloatGroup.scale.setScalar(1 + Math.sin(breathPhase) * 0.008);

    if (activeSlot === 'hero') {
      const dive = heroDiveProgress;
      const diveEased = Math.pow(dive, 1.25);

      const mouseInfluence = 1 - diveEased * 0.92;
      const goalMouseRotY = THREE.MathUtils.clamp(
        targetMouseX * MAX_ROT_RAD * mouseInfluence,
        -MAX_ROT_RAD,
        MAX_ROT_RAD
      );
      const goalMouseRotX = THREE.MathUtils.clamp(
        -targetMouseY * (MAX_ROT_RAD * 0.65) * mouseInfluence,
        -MAX_ROT_RAD,
        MAX_ROT_RAD
      );

      currentRotY = THREE.MathUtils.damp(currentRotY, goalMouseRotY, 4.2, delta);
      currentRotX = THREE.MathUtils.damp(currentRotX, goalMouseRotX, 4.2, delta);
      currentJawRot = THREE.MathUtils.damp(currentJawRot, 0.045, 5.0, delta);
      currentServicesLift = THREE.MathUtils.damp(currentServicesLift, 0, 5.0, delta);
      currentRimIntensity = THREE.MathUtils.damp(currentRimIntensity, 1.0, 4.0, delta);

      const pulseEye = 0.95 + 0.98 * (0.5 + 0.5 * Math.sin(elapsedSeconds * 1.9));
      const goalEye = pulseEye + diveEased * 3.4;
      currentEyeGlow = THREE.MathUtils.damp(currentEyeGlow, goalEye, 5.5, delta);

      skullMouseGroup.rotation.y = currentRotY;
      skullMouseGroup.rotation.x = currentRotX;
      skullPivot.position.y = responsiveState.baseY;

      // Push camera directly toward right eye socket during scroll dive
      const eyeTargetX = 0.27 * responsiveState.baseScale;
      const eyeTargetY = responsiveState.baseY + 0.025 * responsiveState.baseScale;
      const eyeTargetZ = 0.36 * responsiveState.baseScale;

      camera.position.set(
        THREE.MathUtils.lerp(responsiveState.baseCamX, eyeTargetX * 0.96, diveEased),
        THREE.MathUtils.lerp(responsiveState.baseCamY, eyeTargetY + 0.03, diveEased),
        THREE.MathUtils.lerp(responsiveState.baseCamZ, eyeTargetZ + 0.22, diveEased)
      );
      camera.lookAt(
        THREE.MathUtils.lerp(0, eyeTargetX, diveEased),
        THREE.MathUtils.lerp(responsiveState.baseLookY, eyeTargetY, diveEased),
        THREE.MathUtils.lerp(0, eyeTargetZ - 0.18, diveEased)
      );

      softRedBehind.intensity = 20.0 + diveEased * 16.0 + Math.sin(elapsedSeconds * 0.95) * 4.5;
      redUnderLight.intensity = 15.0 + diveEased * 12.0 + Math.sin(elapsedSeconds * 1.35 + 0.7) * 3.5;
    } else {
      // 'services' Sticky Split "WHAT WE DO" states damped with THREE.MathUtils.damp
      let goalRotY = 0;
      let goalRotX = 0.04;
      let goalJaw = 0.045;
      let goalLift = 0;
      let goalEye = 2.4;
      let goalRim = 1.1;

      if (servicesPanelIndex === 0) {
        // Panel 1: turns toward viewer, eyes glow brighter
        goalRotY = targetMouseX * 0.08;
        goalRotX = 0.04;
        goalJaw = 0.045;
        goalLift = 0;
        goalEye = 3.1 + Math.sin(elapsedSeconds * 2.4) * 0.55;
        goalRim = 1.2;
      } else if (servicesPanelIndex === 1) {
        // Panel 2: jaw opens slightly + red waveform line
        goalRotY = 0.16 + targetMouseX * 0.06;
        goalRotX = 0.07;
        goalJaw = 0.31 + Math.sin(elapsedSeconds * 6.5) * 0.035;
        goalLift = 0;
        goalEye = 2.1;
        goalRim = 1.4;
      } else if (servicesPanelIndex === 2) {
        // Panel 3: turns to dramatic profile with intense red rim light
        goalRotY = 1.08 + targetMouseX * 0.05;
        goalRotX = 0.02;
        goalJaw = 0.05;
        goalLift = 0;
        goalEye = 2.2;
        goalRim = 6.2;
      } else {
        // Panel 4: tilts back and rises
        goalRotY = -0.22 + targetMouseX * 0.06;
        goalRotX = -0.34;
        goalJaw = 0.08;
        goalLift = 0.36;
        goalEye = 2.6;
        goalRim = 2.2;
      }

      currentRotY = THREE.MathUtils.damp(currentRotY, goalRotY, 4.4, delta);
      currentRotX = THREE.MathUtils.damp(currentRotX, goalRotX, 4.4, delta);
      currentJawRot = THREE.MathUtils.damp(currentJawRot, goalJaw, 5.2, delta);
      currentServicesLift = THREE.MathUtils.damp(currentServicesLift, goalLift, 4.2, delta);
      currentEyeGlow = THREE.MathUtils.damp(currentEyeGlow, goalEye, 5.0, delta);
      currentRimIntensity = THREE.MathUtils.damp(currentRimIntensity, goalRim, 4.6, delta);

      skullMouseGroup.rotation.y = currentRotY;
      skullMouseGroup.rotation.x = currentRotX;
      skullPivot.position.y = responsiveState.baseY + currentServicesLift;

      camera.position.set(responsiveState.baseCamX, responsiveState.baseCamY, responsiveState.baseCamZ);
      camera.lookAt(0, responsiveState.baseLookY, 0);

      softRedBehind.intensity = 22.0 + Math.sin(elapsedSeconds * 1.1) * 4.0;
      redUnderLight.intensity = 16.0 + Math.sin(elapsedSeconds * 1.4) * 3.0;
    }

    if (currentSkull.mandibleGroup) {
      currentSkull.mandibleGroup.rotation.x = currentJawRot;
    }

    redProfileRimLight.intensity = currentRimIntensity;
    for (let i = 0; i < currentSkull.eyeMaterials.length; i++) {
      currentSkull.eyeMaterials[i].emissiveIntensity = currentEyeGlow;
    }

    // Drift ash & crimson horror embers upward around skull
    for (let i = 0; i < emberCount; i++) {
      const idx3 = i * 3;
      let py = emberPositions[idx3 + 1] + emberSpeeds[i] * delta;
      let px = emberPositions[idx3] + Math.sin(elapsedSeconds * 0.7 + i * 0.9) * 0.08 * delta;
      if (py > 2.2) {
        py = -2.4;
        px = Math.sin(i * 12.9898 + elapsedSeconds) * 0.5 * 6.0;
      }
      emberPositions[idx3] = px;
      emberPositions[idx3 + 1] = py;
    }
    emberPosAttr.needsUpdate = true;

    renderer.render(scene, camera);

    if (isSoftwareGl) {
      scheduleSoftwareDraw(tick);
    } else {
      rafId = requestAnimationFrame(tick);
    }
  };

  const evaluateActiveSlot = () => {
    if (disposed || !isTabVisible || contextLost) {
      cancelPendingFrames();
      setHeroCanvasVisible(false);
      return;
    }

    const hero = slotState.hero;
    const services = slotState.services;
    let nextSlot: SkullSlotName | null = null;

    if (hero.hostEl && hero.visible && services.hostEl && services.visible) {
      nextSlot = services.ratio >= hero.ratio ? 'services' : 'hero';
    } else if (hero.hostEl && hero.visible) {
      nextSlot = 'hero';
    } else if (services.hostEl && services.visible) {
      nextSlot = 'services';
    }

    if (nextSlot !== activeSlot) {
      activeSlot = nextSlot;
      if (activeSlot) {
        const hostEl = slotState[activeSlot].hostEl;
        if (hostEl && domCanvas.parentElement !== hostEl) {
          hostEl.appendChild(domCanvas);
        }
        if (hostEl) {
          applyCameraSizeForHost(activeSlot, hostEl);
        }
      }
    }

    const shouldRun = activeSlot !== null;
    setHeroCanvasVisible(shouldRun);

    if (shouldRun && !loopActive) {
      loopActive = true;
      lastFrameMs = performance.now();
      if (isSoftwareGl) {
        renderer.render(scene, camera);
        scheduleSoftwareDraw(tick);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    } else if (!shouldRun && loopActive) {
      cancelPendingFrames();
    }
  };

  const onVisibilityChange = () => {
    isTabVisible = !document.hidden;
    evaluateActiveSlot();
  };

  const onContextLost = (e: Event) => {
    e.preventDefault();
    contextLost = true;
    cancelPendingFrames();
    setHeroCanvasVisible(false);
    contextLostListeners.forEach((cb) => cb());
  };

  const onWindowResize = () => {
    if (activeSlot && slotState[activeSlot].hostEl) {
      applyCameraSizeForHost(activeSlot, slotState[activeSlot].hostEl!);
    }
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  document.addEventListener('visibilitychange', onVisibilityChange);
  domCanvas.addEventListener('webglcontextlost', onContextLost, false);
  window.addEventListener('resize', onWindowResize, { passive: true });

  return {
    mountSlot(slot, hostEl) {
      slotState[slot].hostEl = hostEl;
      if (!hostEl && activeSlot === slot) {
        activeSlot = null;
      }
      evaluateActiveSlot();
    },
    setSlotVisibility(slot, visible, ratio = visible ? 1 : 0) {
      slotState[slot].visible = visible;
      slotState[slot].ratio = ratio;
      evaluateActiveSlot();
    },
    resizeSlot(slot) {
      if (activeSlot === slot && slotState[slot].hostEl) {
        applyCameraSizeForHost(slot, slotState[slot].hostEl!);
      }
    },
    dispose() {
      disposed = true;
      cancelPendingFrames();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      domCanvas.removeEventListener('webglcontextlost', onContextLost);
      window.removeEventListener('resize', onWindowResize);
      disposeObjectHierarchy(skullPivot, currentSkull.textures);
      emberGeo.dispose();
      emberMat.dispose();
      emberSpriteTex.dispose();
      envRenderTarget.dispose();
      scene.environment = null;
      renderer.dispose();
      if (domCanvas.parentNode) {
        domCanvas.parentNode.removeChild(domCanvas);
      }
      setHeroCanvasVisible(false);
    },
  };
}

export async function acquireSharedSkullRuntime(): Promise<SkullRuntime | null> {
  activeConsumers += 1;
  if (runtimeInstance) return runtimeInstance;
  if (!runtimePromise) {
    runtimePromise = createSharedSkullRuntime()
      .then((rt) => {
        runtimeInstance = rt;
        return rt;
      })
      .catch(() => null);
  }
  return runtimePromise;
}

export function releaseSharedSkullRuntime(slot: SkullSlotName): void {
  slotState[slot].hostEl = null;
  slotState[slot].visible = false;
  slotState[slot].ratio = 0;

  if (runtimeInstance) {
    runtimeInstance.mountSlot(slot, null);
  }

  activeConsumers = Math.max(0, activeConsumers - 1);
  if (activeConsumers === 0 && runtimeInstance) {
    runtimeInstance.dispose();
    runtimeInstance = null;
    runtimePromise = null;
  }
}
