<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getHistory, deleteHistory, type HistoryItem } from '../api/history'
import { getVoiceLabel } from '../constants/voices'

const items = ref<HistoryItem[]>([])
const loading = ref(false)

async function load() {
  loading.value = true
  try {
    items.value = await getHistory()
  } catch {
    // ignore
  } finally {
    loading.value = false
  }
}

async function handleDelete(id: number) {
  await deleteHistory(id)
  items.value = items.value.filter((i) => i.id !== id)
}

onMounted(load)
</script>

<template>
  <div class="history">
    <div class="panel">
      <div class="panel-header">
        <h2>历史记录</h2>
      </div>
      <el-table :data="items" v-loading="loading" style="width: 100%"
        :header-cell-style="{ background: '#1c1c1e', color: '#86868b', border: 'none', fontSize: '12px', fontWeight: '500' }"
        :cell-style="{ background: '#1c1c1e', color: '#f5f5f7', border: 'none', fontSize: '13px' }"
        :row-style="{ background: '#1c1c1e' }"
      >
        <el-table-column prop="topic" label="主题" min-width="120" />
        <el-table-column prop="style" label="文风" width="100" />
        <el-table-column label="语音" width="140">
          <template #default="{ row }">
            {{ getVoiceLabel(row.voice) }}
          </template>
        </el-table-column>
        <el-table-column prop="content" label="文案" min-width="200" show-overflow-tooltip />
        <el-table-column label="时间" width="160">
          <template #default="{ row }">
            {{ new Date(row.createdAt).toLocaleString() }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="80">
          <template #default="{ row }">
            <el-button type="danger" text size="small" @click="handleDelete(row.id)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<style scoped>
.history {
  width: 100%;
}

.panel {
  background: #1c1c1e;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.panel-header {
  padding: 20px 24px 0;
}

.panel-header h2 {
  font-size: 22px;
  font-weight: 600;
  color: #f5f5f7;
  letter-spacing: -0.3px;
}
</style>
