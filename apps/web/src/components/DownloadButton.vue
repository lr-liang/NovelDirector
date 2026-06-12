<script setup lang="ts">
import { useTtsStore } from '../stores/tts'

const store = useTtsStore()

function download() {
  if (!store.audioUrl) return
  const a = document.createElement('a')
  a.href = store.audioUrl
  a.download = 'speech.mp3'
  a.click()
}
</script>

<template>
  <button class="btn-download" v-if="store.audioUrl" @click="download">
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
      <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
    </svg>
    下载
  </button>
</template>

<style scoped>
.btn-download {
  background: #2c2c2e;
  color: #f5f5f7;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  padding: 10px 18px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
}

.btn-download:hover {
  background: #3a3a3c;
  border-color: rgba(255, 255, 255, 0.15);
}
</style>
