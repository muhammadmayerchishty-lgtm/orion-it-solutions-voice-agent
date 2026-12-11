import type { Room } from './rooms';

export function createRoomFallback(room: Room): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 512;
  const context = canvas.getContext('2d');
  if (!context) return canvas;

  const wall = context.createLinearGradient(0, 0, 0, 512);
  wall.addColorStop(0, '#090b0d');
  wall.addColorStop(0.64, room.fogColor);
  wall.addColorStop(1, '#090909');
  context.fillStyle = wall;
  context.fillRect(0, 0, 768, 512);

  const glow = context.createRadialGradient(384, 260, 18, 384, 260, 280);
  glow.addColorStop(0, room.accentColor);
  glow.addColorStop(1, 'transparent');
  context.globalAlpha = 0.46;
  context.fillStyle = glow;
  context.fillRect(0, 0, 768, 512);
  context.globalAlpha = 1;

  context.beginPath();
  context.moveTo(280, 423);
  context.lineTo(280, 245);
  context.quadraticCurveTo(280, 167, 384, 100);
  context.quadraticCurveTo(488, 167, 488, 245);
  context.lineTo(488, 423);
  context.closePath();
  context.fillStyle = '#0b090d';
  context.fill();
  context.strokeStyle = '#67323a';
  context.lineWidth = 5;
  context.stroke();
  context.fillStyle = '#462129';
  context.fillRect(380, 137, 8, 286);
  context.fillRect(289, 248, 190, 7);

  let seed = 17;
  for (let i = 0; i < 6500; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    context.fillStyle = i % 2 ? '#ffffff0a' : '#00000024';
    context.fillRect(seed % 768, (seed >>> 12) % 512, 2, 1);
  }
  return canvas;
}
