<script setup lang="ts">
import { computed } from 'vue'
import { useTtsStore } from '../stores/tts'
import { MIMO_VOICES, MSEDGE_VOICES } from '../constants/voices'

const store = useTtsStore()

const voices = computed(() => store.ttsProvider === 'mimo' ? MIMO_VOICES : MSEDGE_VOICES)
const groups = computed(() => [...new Set(voices.value.map(v => v.group))])
</script>

<template>
  <div class="field">
    <label>语音角色</label>
    <div class="select-wrap">
      <select v-model="store.selectedVoice">
        <optgroup v-for="g in groups" :key="g" :label="g">
          <option v-for="v in voices.filter(v => v.group === g)" :key="v.value" :value="v.value">
            {{ v.label }}
          </option>
        </optgroup>
      </select>
    </div>
  </div>
</template>

<style scoped>
.field {
  display: flex;
  align-items: center;
  gap: 12px;
}

label {
  color: #86868b;
  font-size: 13px;
  white-space: nowrap;
}

.select-wrap {
  flex: 1;
  position: relative;
}

.select-wrap::after {
  content: '';
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  border-left: 4px solid transparent;
  border-right: 4px solid transparent;
  border-top: 5px solid #86868b;
  pointer-events: none;
}

select {
  width: 100%;
  appearance: none;
  -webkit-appearance: none;
  background: #2c2c2e;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  color: #f5f5f7;
  padding: 8px 32px 8px 12px;
  font-size: 13px;
  outline: none;
  cursor: pointer;
  transition: border-color 0.2s;
}

select:focus {
  border-color: #0071e3;
}
</style>
