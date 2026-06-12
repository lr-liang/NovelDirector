<script setup lang="ts">
import { watch, ref, nextTick, onUnmounted } from 'vue'
import { useTtsStore } from '../stores/tts'

const store = useTtsStore()
const audioEl = ref<HTMLAudioElement>()

const playing = ref(false)
const currentTime = ref(0)
const duration = ref(0)
const dragging = ref(false)

let animFrame = 0

function formatTime(s: number) {
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60)
  return `${m}:${sec.toString().padStart(2, '0')}`
}

function togglePlay() {
  if (!audioEl.value) return
  if (playing.value) {
    audioEl.value.pause()
  } else {
    audioEl.value.play()
  }
}

function onPlay() { playing.value = true; tick() }
function onPause() { playing.value = false; cancelAnimationFrame(animFrame) }
function onLoadedMetadata() { duration.value = audioEl.value?.duration || 0 }

function tick() {
  if (!audioEl.value || dragging.value) return
  currentTime.value = audioEl.value.currentTime
  animFrame = requestAnimationFrame(tick)
}

function onSeek(e: MouseEvent) {
  const bar = e.currentTarget as HTMLElement
  const rect = bar.getBoundingClientRect()
  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
  if (audioEl.value) {
    audioEl.value.currentTime = ratio * duration.value
    currentTime.value = audioEl.value.currentTime
  }
}

function progressPercent() {
  if (!duration.value) return 0
  return (currentTime.value / duration.value) * 100
}

watch(() => store.audioUrl, async (url) => {
  if (url) {
    playing.value = false
    currentTime.value = 0
    duration.value = 0
    await nextTick()
    if (audioEl.value) {
      audioEl.value.src = url
      audioEl.value.play()
    }
  }
})

onUnmounted(() => cancelAnimationFrame(animFrame))
</script>

<template>
  <Transition name="fade">
    <div class="player" v-if="store.audioUrl">
      <audio
        ref="audioEl"
        @play="onPlay"
        @pause="onPause"
        @loadedmetadata="onLoadedMetadata"
        @ended="playing = false"
      ></audio>

      <button class="play-btn" @click="togglePlay">
        <svg v-if="!playing" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d="M8 5v14l11-7z"/>
        </svg>
        <svg v-else viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
        </svg>
      </button>

      <span class="time">{{ formatTime(currentTime) }}</span>

      <div class="progress-bar" @click="onSeek">
        <div class="progress-track">
          <div class="progress-fill" :style="{ width: progressPercent() + '%' }"></div>
        </div>
      </div>

      <span class="time">{{ formatTime(duration) }}</span>
    </div>
  </Transition>
</template>

<style scoped>
.player {
  display: flex;
  align-items: center;
  gap: 14px;
  background: #1c1c1e;
  border-radius: 12px;
  padding: 16px 20px;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.play-btn {
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: #0071e3;
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.15s, transform 0.1s;
}

.play-btn:hover {
  background: #0077ed;
}

.play-btn:active {
  transform: scale(0.95);
}

.time {
  font-size: 12px;
  color: #86868b;
  min-width: 36px;
  text-align: center;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.1px;
}

.progress-bar {
  flex: 1;
  padding: 8px 0;
  cursor: pointer;
}

.progress-track {
  height: 4px;
  background: #3a3a3c;
  border-radius: 2px;
  position: relative;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: #0071e3;
  border-radius: 2px;
  transition: width 0.1s linear;
}

.fade-enter-active {
  transition: all 0.4s ease;
}

.fade-leave-active {
  transition: all 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>
