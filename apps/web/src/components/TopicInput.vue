<script setup lang="ts">
import { useAiStore } from '../stores/ai'

const store = useAiStore()
</script>

<template>
  <textarea
    v-model="store.topic"
    placeholder="输入主题，AI 将自动生成演讲稿..."
    rows="3"
  ></textarea>
</template>

<style scoped>
textarea {
  width: 100%;
  background: #2c2c2e;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  color: #f5f5f7;
  padding: 12px 14px;
  font-size: 15px;
  resize: vertical;
  outline: none;
  font-family: inherit;
  transition: border-color 0.2s;
  line-height: 1.5;
}

textarea:focus {
  border-color: #0071e3;
}

textarea::placeholder {
  color: #636366;
}
</style>
