import * as THREE from 'three';

/** A small foreground volume makes camera translation visible without a second renderer. */
export class FlightAtmosphere {
  readonly group = new THREE.Group();
  private readonly texture: THREE.CanvasTexture;
  private readonly dust: THREE.Points;
  private readonly apparition: THREE.Sprite;
  private age = 0;
  private room = '';

  constructor(mobile: boolean) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext('2d')!;
    const glow = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    glow.addColorStop(0, '#c8d9d9'); glow.addColorStop(.18, '#899fa060'); glow.addColorStop(1, '#899fa000');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, 128, 128);
    this.texture = new THREE.CanvasTexture(canvas);
    const positions = new Float32Array((mobile ? 24 : 64) * 3);
    for (let i = 0; i < positions.length; i += 3) {
      positions[i] = Math.sin(i * 12.9898) * 13;
      positions[i + 1] = Math.cos(i * 7.233) * 7;
      positions[i + 2] = -4 - ((i * 7.7) % 25);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.dust = new THREE.Points(geometry, new THREE.PointsMaterial({
      map: this.texture, color: '#adcecf', size: .09, opacity: .4, transparent: true,
      depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    this.group.add(this.dust);
    const veil = document.createElement('canvas'); veil.width = 128; veil.height = 256;
    const v = veil.getContext('2d')!;
    const mist = v.createRadialGradient(64, 115, 8, 64, 115, 110);
    mist.addColorStop(0, '#bdd8d44d'); mist.addColorStop(1, '#bdd8d400');
    v.fillStyle = mist; v.fillRect(0, 0, 128, 256);
    v.fillStyle = '#b9cecc26';
    v.beginPath(); v.ellipse(64, 57, 13, 20, 0, 0, Math.PI * 2); v.fill();
    v.beginPath(); v.moveTo(52, 76); v.bezierCurveTo(25, 110, 39, 148, 24, 230);
    v.quadraticCurveTo(65, 200, 102, 230); v.bezierCurveTo(88, 155, 99, 115, 76, 76); v.fill();
    this.apparition = new THREE.Sprite(new THREE.SpriteMaterial({
      map: new THREE.CanvasTexture(veil), transparent: true, opacity: 0, depthWrite: false,
      blending: THREE.AdditiveBlending,
    }));
    this.apparition.scale.set(3, 6, 1); this.group.add(this.apparition);
  }

  update(seconds: number, room: string, active: boolean) {
    this.group.visible = active;
    if (!active) return;
    if (room !== this.room) { this.room = room; this.age = 0; }
    this.age += seconds;
    this.dust.rotation.y += seconds * .006;
    this.dust.position.y = Math.sin(this.age * .13) * .35;
    const p = Math.min(1, Math.max(0, (this.age - 3) / 22));
    // One distant sighting per room visit; never a jump scare or flashing layer.
    this.apparition.material.opacity = room === 'exterior' ? 0 : Math.sin(p * Math.PI) * .22;
    this.apparition.position.set(-9 + p * 18, -1.2, -24);
  }

  dispose() {
    this.dust.geometry.dispose(); (this.dust.material as THREE.Material).dispose();
    this.apparition.material.map?.dispose(); this.apparition.material.dispose();
    this.texture.dispose(); this.group.clear();
  }
}
