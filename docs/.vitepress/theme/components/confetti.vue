<script setup lang="ts">
import confetti from 'canvas-confetti'
import { onMounted, onBeforeUnmount, ref } from 'vue'

const canvas = ref<HTMLCanvasElement>()
const duration = 15_000
let snow: confetti.CreateTypes | undefined
let frameId: number

function randomInRange(min: number, max: number) {
  return Math.random() * (max - min) + min
}

onMounted(() => {
  if (!canvas.value) return
  snow = confetti.create(canvas.value, { resize: true, useWorker: true, disableForReducedMotion: true })
  const animationEnd = Date.now() + duration
  let skew = 1

  // 沿用原来的逐帧飘雪，后段逐渐抬高生成位置、缩短粒子寿命。
  function frame() {
    const timeLeft = animationEnd - Date.now()
    skew = Math.max(0.8, skew - 0.001)
    snow?.({
      particleCount: 1,
      startVelocity: 0,
      ticks: Math.max(200, 500 * (timeLeft / duration)),
      origin: { x: Math.random(), y: Math.random() * skew - 0.2 },
      colors: ['#ffffff'],
      shapes: ['circle'],
      gravity: randomInRange(0.4, 0.6),
      scalar: randomInRange(0.4, 1),
      drift: randomInRange(-0.4, 0.4)
    })

    if (timeLeft > 0) frameId = requestAnimationFrame(frame)
  }

  frame()
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frameId)
  snow?.reset()
})
</script>

<template>
  <canvas ref="canvas" class="home-snow" aria-hidden="true"></canvas>
</template>

<style scoped>
.home-snow {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}
</style>
