<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';

const canvas = ref<HTMLCanvasElement | null>(null);
const colors = ['#FF1461', '#18FF92', '#5A87FF', '#FBF38C'];
type Point = { x: number; y: number };
type Satellite = { angle: number; radius: number; speed: number; size: number; hue: number; x: number; y: number; trail: Point[] };
type Particle = { x: number; y: number; vx: number; vy: number; size: number; color: string; life: number; age: number };
type Ring = { x: number; y: number; radius: number; color: string; age: number; duration: number; filled: boolean };
let ctx: CanvasRenderingContext2D | null = null;
let frame = 0;
let lastFrame = 0;
let width = 0;
let height = 0;
let cursor: Point | null = null;
let target: Point | null = null;
let satellites: Satellite[] = [];
let particles: Particle[] = [];
let rings: Ring[] = [];
let touchStart: (Point & { id: number }) | null = null;
const random = (a: number, b: number) => a + Math.random() * (b - a);
const paletteColor = () => colors[Math.floor(Math.random() * colors.length)]!;

function resize() {
  if (!canvas.value || !ctx) return;
  width = window.innerWidth;
  height = window.innerHeight;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.value.width = Math.round(width * dpr);
  canvas.value.height = Math.round(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (document.hidden) return;
  if (target || particles.length || rings.length) start();
}
function start() {
  if (!frame && !document.hidden && ctx) { lastFrame = 0; frame = requestAnimationFrame(draw); }
}
function clear() { ctx?.clearRect(0, 0, width, height); }
function stop() {
  if (frame) cancelAnimationFrame(frame);
  frame = 0; lastFrame = 0;
  target = cursor = null;
  satellites = []; particles = []; rings = []; touchStart = null;
  clear();
}
function initSatellites(point: Point) {
  cursor = { ...point };
  satellites = Array.from({ length: 18 }, () => {
    const angle = random(0, Math.PI * 2), radius = random(25, 65);
    return { angle, radius, speed: random(.018, .05) * (Math.random() > .5 ? 1 : -1), size: random(1, 3.8), hue: random(0, 360), x: point.x + Math.cos(angle) * radius, y: point.y + Math.sin(angle) * radius, trail: [] };
  });
}
function move(event: PointerEvent) {
  if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
  target = { x: event.clientX, y: event.clientY };
  if (!cursor) initSatellites(target);
  start();
}
function leave() { target = cursor = null; satellites = []; }
function pointerOut(event: PointerEvent) { if (!event.relatedTarget) leave(); }
function burst(x: number, y: number) {
  const count = window.innerWidth <= 760 ? 14 : 20;
  for (let i = 0; i < count; i++) {
    const angle = random(0, Math.PI * 2), speed = random(2, 5);
    particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, size: random(4, 10), color: paletteColor(), age: 0, life: random(850, 1450) });
  }
  rings.push({ x, y, radius: random(6, 12), color: '#FFFFFF', age: 0, duration: 620, filled: false });
  rings.push({ x, y, radius: 2, color: paletteColor(), age: 0, duration: 360, filled: true });
  // Bound work even during very rapid clicks.
  if (particles.length > 180) particles.splice(0, particles.length - 180);
  if (rings.length > 20) rings.splice(0, rings.length - 20);
  start();
}
function pointerDown(event: PointerEvent) {
  if (!event.isPrimary || event.button !== 0) return;
  if (event.pointerType === 'touch') touchStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
  else burst(event.clientX, event.clientY);
}
function pointerUp(event: PointerEvent) {
  if (event.pointerType !== 'touch' || !touchStart || touchStart.id !== event.pointerId) return;
  if (Math.hypot(event.clientX - touchStart.x, event.clientY - touchStart.y) < 12) burst(event.clientX, event.clientY);
  touchStart = null;
}
function pointerCancel() { touchStart = null; }
function visibility() { if (document.hidden) stop(); }
function draw(now: number) {
  frame = 0;
  if (!ctx || document.hidden) return;
  const dt = lastFrame ? Math.min(32, now - lastFrame) : 16.67;
  const step = dt / 16.67;
  lastFrame = now;
  const c = ctx;
  clear();
  if (cursor && target) {
    const lag = 1 - Math.pow(.84, step);
    cursor.x += (target.x - cursor.x) * lag;
    cursor.y += (target.y - cursor.y) * lag;
    for (const p of satellites) {
      p.angle += p.speed * step;
      p.x += (cursor.x + Math.cos(p.angle) * p.radius - p.x) * lag;
      p.y += (cursor.y + Math.sin(p.angle) * p.radius - p.y) * lag;
      p.trail.unshift({ x: p.x, y: p.y });
      if (p.trail.length > 4) p.trail.pop();
      c.beginPath(); c.moveTo(p.x, p.y);
      for (const point of p.trail) c.lineTo(point.x, point.y);
      c.lineWidth = p.size; c.lineCap = 'round'; c.strokeStyle = `hsla(${p.hue}, 78%, 64%, .4)`; c.stroke();
      c.beginPath(); c.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
      c.fillStyle = `hsla(${p.hue}, 78%, 66%, .85)`; c.fill();
    }
  }
  particles = particles.filter(p => {
    p.age += dt;
    if (p.age >= p.life) return false;
    p.x += p.vx * step; p.y += p.vy * step;
    p.vx *= Math.pow(.976, step); p.vy *= Math.pow(.976, step);
    const progress = p.age / p.life;
    c.globalAlpha = Math.pow(1 - progress, 1.4);
    c.beginPath(); c.arc(p.x, p.y, p.size * Math.pow(1 - progress, .8), 0, Math.PI * 2);
    c.fillStyle = p.color; c.fill();
    return true;
  });
  rings = rings.filter(r => {
    r.age += dt;
    if (r.age >= r.duration) return false;
    const progress = r.age / r.duration;
    c.beginPath(); c.arc(r.x, r.y, r.radius + (r.filled ? 60 : 105) * (1 - Math.pow(1 - progress, 2)), 0, Math.PI * 2);
    c.globalAlpha = (r.filled ? .23 : .65) * Math.pow(1 - progress, 2);
    if (r.filled) { c.fillStyle = r.color; c.fill(); }
    else { c.strokeStyle = r.color; c.lineWidth = Math.max(.5, 4 * (1 - progress)); c.stroke(); }
    return true;
  });
  c.globalAlpha = 1;
  if (target || particles.length || rings.length) frame = requestAnimationFrame(draw);
}

onMounted(() => {
  ctx = canvas.value?.getContext('2d') ?? null;
  if (!ctx) return;
  resize();
  window.addEventListener('pointermove', move, { passive: true });
  window.addEventListener('pointerout', pointerOut, { passive: true });
  window.addEventListener('pointerdown', pointerDown, { capture: true, passive: true });
  window.addEventListener('pointerup', pointerUp, { capture: true, passive: true });
  window.addEventListener('pointercancel', pointerCancel, { passive: true });
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('blur', stop);
  document.addEventListener('visibilitychange', visibility);
});
onBeforeUnmount(() => {
  stop();
  window.removeEventListener('pointermove', move);
  window.removeEventListener('pointerout', pointerOut);
  window.removeEventListener('pointerdown', pointerDown, true);
  window.removeEventListener('pointerup', pointerUp, true);
  window.removeEventListener('pointercancel', pointerCancel);
  window.removeEventListener('resize', resize);
  window.removeEventListener('blur', stop);
  document.removeEventListener('visibilitychange', visibility);
  ctx = null;
});
</script>

<template>
  <Teleport to="body">
    <canvas ref="canvas" class="pointer-effects" aria-hidden="true"></canvas>
  </Teleport>
</template>
