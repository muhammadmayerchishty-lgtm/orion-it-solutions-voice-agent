import { FlightAtmosphere } from './FlightAtmosphere';
﻿import * as THREE from 'three';
import { clamp } from './effects';
import { createRoomFallback } from './fallback';
import { ROOMS, type Room, type RoomHotspot, type RoomId } from './rooms';

export interface PanoViewerOptions {
  room?: Room;
  autoDrift?: boolean;
  cinematic?: boolean;
  onRoomRequest?: (id: RoomId) => void;
  onSectionRequest?: (id: string) => void;
  onRoomChange?: (id: RoomId) => void;
}

type Asset = {
  texture: THREE.Texture;
  source: string;
  bitmap?: ImageBitmap;
};

type Door = {
  from: Room;
  to: Room;
  direction: -1 | 1;
  elapsed: number;
  fov: number;
  yaw: number;
};

const YAW_SPAN = 200;
const PITCH_SPAN = 90;
const DURATION = 1400;
const roomIndex = (id: RoomId) => ROOMS.findIndex((room) => room.id === id);
const findRoom = (id: RoomId) => ROOMS[roomIndex(id)];
const radians = THREE.MathUtils.degToRad;

function pointAt(yaw: number, pitch: number, out: THREE.Vector3) {
  const y = radians(yaw);
  const p = radians(pitch);
  return out.set(Math.sin(y) * Math.cos(p), Math.sin(p), -Math.cos(y) * Math.cos(p));
}

function element<K extends keyof HTMLElementTagNameMap>(tag: K, className: string) {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

export class PanoViewer {
  private readonly abort = new AbortController();
  private readonly motion = matchMedia('(prefers-reduced-motion: reduce)');
  private readonly coarse = matchMedia('(pointer: coarse)').matches;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(40, 1, 0.1, 120);
  private readonly material = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  private readonly partial = new THREE.SphereGeometry(
    50, 80, 36, radians(270 - YAW_SPAN / 2), radians(YAW_SPAN),
    radians(90 - PITCH_SPAN / 2), radians(PITCH_SPAN)
  ).scale(-1, 1, 1);
  private readonly full = new THREE.SphereGeometry(50, 80, 40, radians(90)).scale(-1, 1, 1);
  private readonly fog = new THREE.Mesh(
    new THREE.SphereGeometry(51, 24, 16).scale(-1, 1, 1),
    new THREE.MeshBasicMaterial()
  );
  private readonly shell = new THREE.Mesh(this.partial, this.material);
  private readonly backing = element('div', 'pano-backing');
  private readonly overlay = element('div', 'pano-door');
  private readonly flash = element('div', 'pano-flash');
  private readonly controls = element('div', 'pano-hotspots');
  private readonly tilt = element('button', 'pano-tilt');
  private readonly coordinate = new THREE.Vector3();
  private readonly forward = new THREE.Vector3();
  private readonly flightPosition = new THREE.Vector3();
  private readonly assets = new Map<RoomId, Asset>();
  private readonly pending = new Map<RoomId, Promise<void>>();
  private readonly resize: ResizeObserver;
  private readonly visibility: IntersectionObserver;
  private renderer?: THREE.WebGLRenderer;
  private room: Room;
  private buttons: { node: HTMLButtonElement; spot: RoomHotspot }[] = [];
  private atmosphere?: FlightAtmosphere;
  private flightTarget = 0;
  private flight = 0;
  private flightEnabled = true;
  private flightTime = 0;
  private frame = 0;
  private last = 0;
  private visible = false;
  private enabled = true;
  private webglFailed = false;
  private baseYaw = 0;
  private offsetYaw = 0;
  private pitch = 0;
  private fov: number;
  private driftSign = 1;
  private velocity = 0;
  private pitchVelocity = 0;
  private mouseYaw = 0;
  private mousePitch = 0;
  private orientationEnabled = false;
  private tiltOrigin?: { gamma: number; beta: number };
  private drag?: { id: number; x: number; y: number; touch: boolean; moved: boolean };
  private suppressPick = false;
  private door?: Door;
  private scrubbed = false;
  private debugOutput?: HTMLOutputElement;

  constructor(private readonly container: HTMLElement, private readonly options: PanoViewerOptions = {}) {
    this.room = options.room ?? ROOMS[0];
    this.fov = this.room.fov;
    this.baseYaw = this.room.entryYaw;
    this.fog.material.onBeforeCompile = (shader) => {
      shader.vertexShader = 'varying float panoAltitude;\n' + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>', '#include <begin_vertex>\npanoAltitude = position.y / 51.0;'
      );
      shader.fragmentShader = 'varying float panoAltitude;\n' + shader.fragmentShader;
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <color_fragment>',
        '#include <color_fragment>\ndiffuseColor.rgb *= 0.35 + 0.65 * exp(-4.0 * abs(panoAltitude));'
      );
    };
    this.scene.add(this.shell, this.fog);
    this.container.classList.add('pano-viewer');
    this.container.append(this.backing, this.overlay, this.flash, this.controls);
    this.setupRenderer();
    this.setupControls();
    if (options.cinematic && this.renderer) {
      this.atmosphere = new FlightAtmosphere(this.coarse);
      this.scene.add(this.atmosphere.group);
    }

    this.resize = new ResizeObserver(this.onResize);
    this.resize.observe(container);
    this.visibility = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      this.schedule();
    });
    this.visibility.observe(container);
    document.addEventListener('visibilitychange', this.schedule, { signal: this.abort.signal });
    this.motion.addEventListener('change', this.onMotionChange, { signal: this.abort.signal });
    this.showRoom(this.room);
    this.onResize();
  }

  private get isStatic() {
    return this.motion.matches || !this.renderer;
  }

  private setupRenderer() {
    if (this.motion.matches || this.renderer || this.webglFailed) return;
    try {
      const renderer = new THREE.WebGLRenderer({ antialias: !this.coarse, powerPreference: 'low-power' });
      this.renderer = renderer;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.domElement.className = 'pano-canvas';
      renderer.domElement.setAttribute('aria-hidden', 'true');
      renderer.domElement.addEventListener('webglcontextlost', (event) => {
        event.preventDefault();
        this.useStaticFallback();
      }, { signal: this.abort.signal });
      this.container.insertBefore(renderer.domElement, this.overlay);
    } catch {
      this.useStaticFallback();
    }
  }

  private useStaticFallback() {
    this.webglFailed = true;
    this.renderer?.domElement.remove();
    this.renderer?.dispose();
    this.renderer = undefined;
    if (this.door) this.showRoom(this.door.to);
    this.door = undefined;
    this.resetDoor();
    this.tilt.hidden = true;
    this.schedule();
  }

  private onMotionChange = () => {
    this.setupRenderer();
    if (this.renderer) this.renderer.domElement.hidden = this.motion.matches;
    if (this.isStatic && this.door) {
      this.showRoom(this.door.to);
      this.door = undefined;
    }
    this.tilt.hidden = this.isStatic;
    this.resetDoor();
    this.onResize();
  };

  private onResize = () => {
    const width = Math.max(1, this.container.clientWidth);
    const height = Math.max(1, this.container.clientHeight);
    this.camera.aspect = width / height;
    this.renderer?.setSize(width, height, false);
    this.schedule();
  };

  loadRoom(id: RoomId): Promise<void> {
    if (this.abort.signal.aborted || this.assets.has(id)) return Promise.resolve();
    const existing = this.pending.get(id);
    if (existing) return existing;
    const room = this.options.room?.id === id ? this.options.room : findRoom(id);
    if (!room) return Promise.resolve();

    const task = this.fetchAsset(room).then((asset) => {
      if (this.abort.signal.aborted || Math.abs(roomIndex(this.room.id) - roomIndex(id)) > 1) {
        this.disposeAsset(asset);
        return;
      }
      this.assets.set(id, asset);
      if (this.room.id === id) this.applyAsset();
      this.schedule();
    }).finally(() => this.pending.delete(id));
    this.pending.set(id, task);
    return task;
  }

  private async fetchAsset(room: Room): Promise<Asset> {
    let bitmap: ImageBitmap | undefined;
    let image: HTMLImageElement | HTMLCanvasElement | ImageBitmap;
    let source: string = room.image;
    try {
      const response = await fetch(room.image, { signal: this.abort.signal });
      if (!response.ok) throw new Error('Room image unavailable');
      const blob = await response.blob();
      if (typeof createImageBitmap === 'function') {
        try {
          // WebGL unpack flipping does not apply to ImageBitmap.
          bitmap = await createImageBitmap(blob, { imageOrientation: 'flipY' });
        } catch {
          // Some browsers only support these formats through their HTML decoder.
        }
      }
      if (bitmap) {
        image = bitmap;
      } else {
        const objectUrl = URL.createObjectURL(blob);
        try {
          const decoded = new Image();
          decoded.src = objectUrl;
          await decoded.decode();
          image = decoded;
        } finally {
          URL.revokeObjectURL(objectUrl);
        }
      }
    } catch {
      image = createRoomFallback(room);
      source = image.toDataURL();
    }
    const texture = new THREE.Texture(image);
    texture.flipY = !bitmap;
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.generateMipmaps = true;
    texture.needsUpdate = true;
    return { texture, source, bitmap };
  }

  private disposeAsset(asset: Asset) {
    asset.texture.dispose();
    asset.bitmap?.close();
  }

  private applyAsset() {
    const asset = this.assets.get(this.room.id);
    this.material.map = asset?.texture ?? null;
    this.material.needsUpdate = true;
    this.shell.visible = Boolean(asset);
    this.backing.style.backgroundImage = asset ? 'url("' + asset.source + '")' : '';
    this.container.classList.toggle('pano-draw', Boolean(this.renderer && asset));
  }

  private showRoom(room: Room) {
    const changed = this.room.id !== room.id;
    this.room = room;
    this.shell.geometry = room.fullSphere ? this.full : this.partial;
    this.fog.material.color.set(room.fogColor);
    this.backing.style.backgroundColor = room.fogColor;
    this.offsetYaw = this.pitch = this.velocity = this.pitchVelocity = 0;
    this.applyAsset();
    this.renderButtons();
    const index = roomIndex(room.id);
    for (const [id, asset] of this.assets) {
      if (Math.abs(roomIndex(id) - index) > 1) {
        this.disposeAsset(asset);
        this.assets.delete(id);
      }
    }
    void this.loadRoom(room.id).then(() => {
      if (this.room.id !== room.id || this.abort.signal.aborted) return;
      const next = ROOMS[index + 1];
      const previous = ROOMS[index - 1];
      if (next) void this.loadRoom(next.id);
      if (previous) void this.loadRoom(previous.id);
    });
    if (changed) this.options.onRoomChange?.(room.id);
  }

  setFlight(progress: number, enabled = true) {
    this.flightTarget = clamp(progress, 0, 1);
    this.flightEnabled = enabled;
    this.schedule();
  }

  setPose(id: RoomId, yaw?: number, fov?: number) {
    const room = findRoom(id);
    if (!room) return;
    this.door = undefined;
    if (this.room.id !== room.id) this.showRoom(room);
    this.baseYaw = yaw ?? room.entryYaw;
    this.fov = fov ?? room.fov;
    this.resetDoor();
    this.schedule();
  }

  transitionTo(fromId: RoomId, toId: RoomId, direction: -1 | 1, progress?: number) {
    const from = findRoom(fromId);
    const to = findRoom(toId);
    if (!from || !to) return;
    if (progress === undefined && this.room.id === toId && !this.door) return;
    if (this.isStatic) {
      this.setPose(progress !== undefined && progress < 0.5 ? fromId : toId);
      return;
    }
    if (progress !== undefined) {
      this.door = undefined;
      this.scrubDoor(from, to, direction, progress, from.fov, from.yawRange[1]);
    } else {
      this.door = { from: this.room, to, direction, elapsed: 0, fov: this.camera.fov, yaw: this.baseYaw };
      void this.loadRoom(toId);
    }
    this.schedule();
  }

  private scrubDoor(from: Room, to: Room, direction: -1 | 1, p: number, fov: number, yaw: number) {
    this.scrubbed = true;
    const firstHalf = p < 0.5;
    const room = firstHalf ? from : to;
    if (this.room.id !== room.id) this.showRoom(room);
    const t = firstHalf ? (p * 2) ** 2 : (1 - (p - 0.5) * 2) ** 2;
    this.fov = (firstHalf ? fov : room.fov) - 18 * t;
    this.baseYaw = firstHalf
      ? yaw + direction * 4 * t
      : room.entryYaw - direction * 5 * t;
    this.overlay.style.opacity = String(t * 0.9);
    this.flash.style.opacity = String(Math.max(0, 1 - Math.abs(p - 0.5) * 18) * 0.86);
    this.controls.inert = p > 0.08 && p < 0.92;
    this.controls.style.opacity = String(1 - t);
  }

  private resetDoor() {
    if (!this.scrubbed) return;
    this.scrubbed = false;
    this.overlay.style.opacity = '0';
    this.flash.style.opacity = '0';
    this.controls.inert = false;
    this.controls.style.opacity = '1';
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
    this.container.inert = !enabled;
    this.schedule();
  }

  private schedule = () => {
    if (!this.visible || !this.enabled || document.hidden || this.abort.signal.aborted) {
      cancelAnimationFrame(this.frame);
      this.frame = this.last = 0;
    } else if (!this.frame) {
      this.frame = requestAnimationFrame(this.tick);
    }
  };

  private tick = (now: number) => {
    this.frame = 0;
    const time = this.last ? Math.min(50, now - this.last) : 1000 / 60;
    this.last = now;
    const frames = time / (1000 / 60);
    if (this.door) {
      const door = this.door;
      door.elapsed += time;
      this.scrubDoor(door.from, door.to, door.direction,
        clamp(door.elapsed / DURATION, 0, 1), door.fov, door.yaw);
      if (door.elapsed >= DURATION) this.setPose(door.to.id);
    }
    if (!this.isStatic && !this.scrubbed && !this.drag) {
      if (Math.abs(this.velocity) + Math.abs(this.pitchVelocity) > 0.025) {
        this.offsetYaw += this.velocity * frames;
        this.pitch += this.pitchVelocity * frames;
        this.velocity *= 0.9 ** frames;
        this.pitchVelocity *= 0.9 ** frames;
      } else if (this.options.autoDrift !== false && !this.orientationEnabled) {
        this.offsetYaw += 0.02 * frames * this.driftSign;
        if (Math.abs(this.offsetYaw) > 3) this.driftSign *= -1;
      }
    }

    const room = this.room;
    const flying = !!this.options.cinematic && this.flightEnabled && !this.isStatic && !this.drag;
    this.flight += (this.flightTarget - this.flight) * (1 - Math.exp(-time / 550));
    if (!this.isStatic) this.flightTime += time / 1000;
    const arc = this.flight * Math.PI * 2;
    const sway = Math.sin(this.flightTime * .16);
    const travelX = flying ? Math.sin(arc) * 1.1 : 0;
    const travelY = flying ? .85 - this.flight * 1.4 + sway * .12 : 0;
    const travelZ = flying ? -this.flight * 1.8 : 0;
    this.camera.position.lerp(this.flightPosition.set(travelX, travelY, travelZ), 1 - Math.exp(-time / 650));
    this.atmosphere?.update(time / 1000, room.id, !this.isStatic);
    const fov = this.isStatic ? room.fov : this.fov - (flying ? Math.sin(this.flight * Math.PI) * 7 : 0);
    // Leave two degrees of texture near every bound. The vertical fit accounts
    // for corner rays and the horizontal fit for ultrawide viewports.
    const partialLimit = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(radians(76)) / this.camera.aspect));
    this.camera.fov = room.fullSphere ? fov : Math.min(fov, partialLimit, 72);
    this.camera.updateProjectionMatrix();
    const halfHorizontal = THREE.MathUtils.radToDeg(Math.atan(
      Math.tan(radians(this.camera.fov / 2)) * this.camera.aspect
    ));
    const yaw = this.isStatic ? 0 : clamp((flying ? -8 + this.flight * 16 + sway : this.baseYaw) + this.offsetYaw, ...room.yawRange);
    const pitch = this.isStatic ? 0 : clamp(this.pitch + (flying ? 4 - this.flight * 7 : 0), ...room.pitchRange);
    if (!this.isStatic) {
      if (!flying) this.offsetYaw = yaw - this.baseYaw;
      if (!flying) this.pitch = pitch;
    }
    pointAt(
      room.fullSphere ? yaw : clamp(yaw, -94 + halfHorizontal, 94 - halfHorizontal),
      room.fullSphere ? pitch : clamp(pitch, -40 + this.camera.fov / 2, 40 - this.camera.fov / 2),
      this.forward
    );
    this.camera.lookAt(this.coordinate.copy(this.forward).multiplyScalar(50));
    this.camera.updateMatrixWorld();
    this.projectButtons();
    if (!this.isStatic) {
      try {
        this.renderer?.render(this.scene, this.camera);
      } catch {
        this.useStaticFallback();
      }
      this.schedule();
    }
  };

  private renderButtons() {
    this.buttons = this.room.hotspots.map((spot) => {
      const node = element('button', 'pano-spot');
      node.type = 'button';
      node.setAttribute('aria-label', spot.label);
      const label = element('span', 'pano-spot-label');
      label.textContent = spot.label;
      node.append(label);
      node.onclick = () => {
        if (spot.targetRoom) {
          if (this.options.onRoomRequest) this.options.onRoomRequest(spot.targetRoom);
          else {
            const direction = roomIndex(spot.targetRoom) > roomIndex(this.room.id) ? 1 : -1;
            this.transitionTo(this.room.id, spot.targetRoom, direction);
          }
        } else if (spot.sectionId) {
          if (this.options.onSectionRequest) this.options.onSectionRequest(spot.sectionId);
          else {
            const section = document.getElementById(spot.sectionId);
            if (section) {
              section.tabIndex = -1;
              section.focus({ preventScroll: true });
              section.scrollIntoView({ behavior: this.motion.matches ? 'instant' : 'smooth' });
            }
          }
        }
      };
      return { node, spot };
    });
    this.controls.replaceChildren(...this.buttons.map(({ node }) => node));
  }

  private projectButtons() {
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    for (const { node, spot } of this.buttons) {
      pointAt(spot.yaw, spot.pitch, this.coordinate);
      const inFront = this.coordinate.dot(this.forward) > 0;
      this.coordinate.multiplyScalar(49).project(this.camera);
      const { x, y } = this.coordinate;
      node.hidden = !inFront || Math.abs(x) > 0.96 || Math.abs(y) > 0.94;
      if (!node.hidden) node.style.transform =
        'translate3d(' + ((x + 1) * width / 2) + 'px,' + ((1 - y) * height / 2) + 'px,0) translate(-50%,-50%)';
    }
  }

  private setupControls() {
    const { signal } = this.abort;
    this.container.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 || (event.target as HTMLElement).closest('button')) return;
      this.suppressPick = false;
      if (this.isStatic || this.scrubbed) return;
      this.drag = { id: event.pointerId, x: event.clientX, y: event.clientY,
        touch: event.pointerType === 'touch', moved: false };
      this.velocity = this.pitchVelocity = 0;
      this.container.setPointerCapture(event.pointerId);
    }, { signal });
    this.container.addEventListener('pointermove', (event) => {
      if (this.isStatic || this.scrubbed) return;
      const drag = this.drag;
      if (drag?.id === event.pointerId) {
        const dx = event.clientX - drag.x;
        const dy = event.clientY - drag.y;
        if (drag.touch && !drag.moved && Math.abs(dy) > Math.abs(dx)) return;
        if (!drag.moved && Math.hypot(dx, dy) < 4) return;
        drag.moved = this.suppressPick = true;
        this.offsetYaw -= dx * 0.12;
        if (!drag.touch) this.pitch += dy * 0.10;
        this.velocity = -dx * 0.08;
        this.pitchVelocity = drag.touch ? 0 : dy * 0.06;
        drag.x = event.clientX;
        drag.y = event.clientY;
      } else if (!drag && event.pointerType === 'mouse') {
        const rect = this.container.getBoundingClientRect();
        const yaw = clamp(((event.clientX - rect.left) / rect.width - 0.5) * 6, -3, 3);
        const pitch = clamp((0.5 - (event.clientY - rect.top) / rect.height) * 6, -3, 3);
        this.offsetYaw += yaw - this.mouseYaw;
        this.pitch += pitch - this.mousePitch;
        this.mouseYaw = yaw;
        this.mousePitch = pitch;
      }
    }, { signal });
    const stop = (event: PointerEvent) => {
      if (this.drag?.id === event.pointerId) this.drag = undefined;
    };
    this.container.addEventListener('pointerup', stop, { signal });
    this.container.addEventListener('pointercancel', stop, { signal });
    this.container.addEventListener('lostpointercapture', stop, { signal });

    if (this.coarse && typeof DeviceOrientationEvent !== 'undefined') {
      this.tilt.type = 'button';
      this.tilt.textContent = 'Tilt to look';
      this.tilt.hidden = this.isStatic;
      this.tilt.setAttribute('aria-pressed', 'false');
      this.controls.before(this.tilt);
      this.tilt.addEventListener('click', async () => {
        const orientation = DeviceOrientationEvent as typeof DeviceOrientationEvent & {
          requestPermission?: () => Promise<string>;
        };
        try {
          if (!this.orientationEnabled && orientation.requestPermission &&
              await orientation.requestPermission() !== 'granted') return;
          if (signal.aborted) return;
          this.orientationEnabled = !this.orientationEnabled;
          this.tiltOrigin = undefined;
          this.tilt.setAttribute('aria-pressed', String(this.orientationEnabled));
        } catch {
          this.tilt.setAttribute('aria-pressed', 'false');
        }
      }, { signal });
      window.addEventListener('deviceorientation', (event) => {
        if (!this.orientationEnabled || this.isStatic || this.scrubbed ||
            event.gamma === null || event.beta === null) return;
        const { gamma, beta } = event;
        this.tiltOrigin ??= { gamma, beta };
        this.offsetYaw = (gamma - this.tiltOrigin.gamma) * 0.45;
        this.pitch = (beta - this.tiltOrigin.beta) * 0.3;
      }, { signal });
    }

    if (new URLSearchParams(location.search).has('debug')) this.setupDebug();
  }

  private setupDebug() {
    const panel = element('div', 'pano-debug');
    this.debugOutput = element('output', 'pano-coordinates');
    this.debugOutput.textContent = 'Click the panorama to pick coordinates';
    this.debugOutput.setAttribute('aria-live', 'polite');
    const copy = element('button', 'pano-copy');
    copy.type = 'button';
    copy.textContent = 'Copy';
    copy.disabled = true;
    panel.append(this.debugOutput, copy);
    this.container.append(panel);
    copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(this.debugOutput?.textContent ?? '');
        copy.textContent = 'Copied';
      } catch {
        const selection = getSelection();
        const range = document.createRange();
        range.selectNodeContents(this.debugOutput ?? panel);
        selection?.removeAllRanges();
        selection?.addRange(range);
        copy.textContent = 'Selected';
      }
    };
    this.container.addEventListener('click', (event) => {
      if (this.suppressPick || (event.target as HTMLElement).closest('button,.pano-debug')) return;
      const rect = this.container.getBoundingClientRect();
      this.coordinate.set(
        (event.clientX - rect.left) / rect.width * 2 - 1,
        1 - (event.clientY - rect.top) / rect.height * 2,
        0.5
      ).unproject(this.camera).normalize();
      const degrees = THREE.MathUtils.radToDeg;
      const point = {
        yaw: Number(degrees(Math.atan2(this.coordinate.x, -this.coordinate.z)).toFixed(2)),
        pitch: Number(degrees(Math.asin(this.coordinate.y)).toFixed(2)),
      };
      console.info('[Panorama hotspot]', point);
      if (this.debugOutput) this.debugOutput.textContent = JSON.stringify(point);
      copy.disabled = false;
      copy.textContent = 'Copy';
    }, { signal: this.abort.signal });
  }

  destroy() {
    this.abort.abort();
    cancelAnimationFrame(this.frame);
    this.resize.disconnect();
    this.visibility.disconnect();
    this.atmosphere?.dispose();
    this.material.dispose();
    this.partial.dispose();
    this.full.dispose();
    this.fog.geometry.dispose();
    this.fog.material.dispose();
    for (const asset of this.assets.values()) this.disposeAsset(asset);
    this.assets.clear();
    this.renderer?.dispose();
    this.renderer?.forceContextLoss();
    this.container.replaceChildren();
    this.container.inert = false;
    this.container.classList.remove('pano-viewer', 'pano-draw');
  }
}
