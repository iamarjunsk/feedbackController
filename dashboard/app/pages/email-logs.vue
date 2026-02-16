<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { Mail, CheckCircle, XCircle, AlertCircle, RotateCw } from 'lucide-vue-next';

interface EmailLog {
  id: string;
  recipient: string;
  subject: string;
  status: 'SENT' | 'FAILED' | 'SKIPPED';
  error?: string;
  createdAt: string;
}

const api = useApi();
const logs = ref<EmailLog[]>([]);
const isLoading = ref(true);
const page = ref(1);
const totalPages = ref(1);

const fetchLogs = async (p: number = 1) => {
  isLoading.value = true;
  try {
    const res = await api.get<any>(`/v1/notifications/logs?page=${p}&limit=20`);
    logs.value = res.data;
    page.value = res.meta.page;
    totalPages.value = res.meta.totalPages;
  } catch (err) {
    console.error('Failed to fetch logs', err);
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => fetchLogs());

const formatDate = (date: string) => {
  return new Date(date).toLocaleString();
};
</script>

<template>
  <div class="container logs-page">
    <div class="header">
      <div>
        <h1 class="heading-2">Email Logs</h1>
        <p class="text-muted">Track all system email notifications</p>
      </div>
      <button @click="fetchLogs(page)" class="btn btn-ghost">
        <RotateCw :size="20" />
      </button>
    </div>

    <div v-if="isLoading" class="loading-state">
      <div class="spinner"></div>
    </div>

    <div v-else-if="logs.length === 0" class="empty-state">
      <div class="empty-icon">
        <Mail :size="48" style="opacity: 0.5" />
      </div>
      <h3>No logs found</h3>
      <p class="text-muted">No email activity recorded yet.</p>
    </div>

    <div v-else class="logs-table-container glass-card">
      <table class="logs-table">
        <thead>
          <tr>
            <th>Status</th>
            <th>Recipient</th>
            <th>Subject</th>
            <th>Time</th>
            <th>Details</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="log in logs" :key="log.id">
            <td>
              <div class="status-badge" :class="log.status.toLowerCase()">
                <CheckCircle v-if="log.status === 'SENT'" :size="16" />
                <XCircle v-else-if="log.status === 'FAILED'" :size="16" />
                <AlertCircle v-else :size="16" />
                <span>{{ log.status }}</span>
              </div>
            </td>
            <td>{{ log.recipient }}</td>
            <td>{{ log.subject }}</td>
            <td>{{ formatDate(log.createdAt) }}</td>
            <td class="error-text" :title="log.error">{{ log.error ? log.error.substring(0, 30) + (log.error.length > 30 ? '...' : '') : '-' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    
    <!-- Pagination -->
    <div v-if="totalPages > 1" class="pagination">
      <button :disabled="page === 1" @click="fetchLogs(page - 1)" class="btn btn-sm">Prev</button>
      <span>Page {{ page }} of {{ totalPages }}</span>
      <button :disabled="page === totalPages" @click="fetchLogs(page + 1)" class="btn btn-sm">Next</button>
    </div>
  </div>
</template>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.heading-2 {
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 0.25rem;
}

.logs-table-container {
  overflow-x: auto;
  border-radius: var(--radius-lg);
  padding: 0;
}

.logs-table {
  width: 100%;
  border-collapse: collapse;
}

.logs-table th, .logs-table td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid var(--color-border);
}

.logs-table th {
  background: rgba(0, 0, 0, 0.2);
  font-weight: 600;
  color: var(--color-text-muted);
}

.logs-table tr:last-child td {
  border-bottom: none;
}

.status-badge {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.85rem;
  font-weight: 600;
  padding: 0.25rem 0.5rem;
  border-radius: var(--radius-full);
  width: fit-content;
}

.status-badge.sent { background: rgba(34, 197, 94, 0.1); color: #4ade80; }
.status-badge.failed { background: rgba(239, 68, 68, 0.1); color: #f87171; }
.status-badge.skipped { background: rgba(234, 179, 8, 0.1); color: #facc15; }

.error-text {
  color: #f87171;
  font-size: 0.85rem;
  max-width: 200px;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin-top: 2rem;
}

.btn-sm {
  padding: 0.25rem 0.75rem;
  font-size: 0.875rem;
}

.glass-card {
  background: rgba(30, 41, 59, 0.4);
  backdrop-filter: blur(12px);
  border: 1px solid var(--color-border);
}

/* Reusing loading/empty states from dashboard */
.loading-state, .empty-state {
  text-align: center;
  padding: 4rem 0;
}
.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(99, 102, 241, 0.3);
  border-radius: 50%;
  border-top-color: var(--color-primary);
  animation: spin 1s ease-in-out infinite;
  margin: 0 auto;
}
@keyframes spin { to { transform: rotate(360deg); } }
</style>
