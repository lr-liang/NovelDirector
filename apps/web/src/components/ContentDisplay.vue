<script setup lang="ts">
import { computed } from 'vue'
import MarkdownIt from 'markdown-it'

const props = defineProps<{ content: string }>()

const md = new MarkdownIt()
const html = computed(() => md.render(props.content || ''))
</script>

<template>
  <Transition name="fade">
    <div class="content-display" v-if="content">
      <div class="markdown-body" v-html="html"></div>
    </div>
  </Transition>
</template>

<style scoped>
.content-display {
  background: #2c2c2e;
  border-radius: 10px;
  padding: 18px;
  max-height: 320px;
  overflow-y: auto;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.markdown-body {
  color: #d1d1d6;
  font-size: 14px;
  line-height: 1.7;
}

.markdown-body :deep(p) {
  margin: 0 0 10px;
}

.markdown-body :deep(p:last-child) {
  margin-bottom: 0;
}

.markdown-body :deep(h1),
.markdown-body :deep(h2),
.markdown-body :deep(h3) {
  color: #f5f5f7;
  margin: 16px 0 8px;
  font-weight: 600;
}

.markdown-body :deep(code) {
  background: #3a3a3c;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 13px;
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
  transform: translateY(6px);
}
</style>
