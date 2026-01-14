<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { 
  ArrowLeft, Bug, Lightbulb, HelpCircle, MessageSquare, 
  CheckCircle, Clock, AlertCircle, Calendar, RefreshCcw,
  Monitor, Globe, User
} from 'lucide-vue-next';

const route = useRoute();
const router = useRouter();
const api = useApi();
const projectId = route.params.id as string;

interface Feedback {
  id: string;
  title: string;
  type: 'BUG' | 'FEATURE' | 'SUPPORT' | 'GENERAL';
  status: 'NEW' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
  createdAt: string;
}

interface FeedbackDetail extends Feedback {
  content: string;
  metadata?: {
    url?: string;
    browser?: string;
    userId?: string;
    [key: string]: any;
  };
}

interface ProjectStats {
  total: number;
  byStatus: Record<string, number>;
  byType: Record<string, number>;
}

const project = ref<any>(null);
const stats = ref<ProjectStats | null>(null);
const feedbackList = ref<Feedback[]>([]);
const selectedFeedback = ref<FeedbackDetail | null>(null);

const isLoading = ref(true);
const isFeedbackLoading = ref(false);
const activeFilter = ref<string>('ALL');

const filters = [
  { label: 'All', value: 'ALL' },
  { label: 'New', value: 'NEW' },
  { label: 'In Progress', value: 'IN_PROGRESS' },
  { label: 'Resolved', value: 'RESOLVED' },
  { label: 'Closed', value: 'CLOSED' },
];

const fetchProjectData = async () => {
  try {
    const [proj, stat] = await Promise.all([
      api.get(`/v1/projects/${projectId}`),
      api.get<ProjectStats>(`/v1/feedback/${projectId}/stats`),
    ]);
    project.value = proj;
    stats.value = stat;
  } catch (err) {
    console.error('Failed to fetch project', err);
    router.push('/dashboard');
  } finally {
    isLoading.value = false;
  }
};

const fetchFeedback = async () => {
  isFeedbackLoading.value = true;
  try {
    const query = activeFilter.value !== 'ALL' ? `?status=${activeFilter.value}` : '';
    const response = await api.get<{ data: Feedback[], meta: any }>(`/v1/feedback/${projectId}${query}`);
    feedbackList.value = response.data || [];
  } catch (err) {
    console.error('Failed to fetch feedback', err);
    feedbackList.value = [];
  } finally {
    isFeedbackLoading.value = false;
  }
};

const openFeedback = async (id: string) => {
  try {
    selectedFeedback.value = await api.get<FeedbackDetail>(`/v1/feedback/${projectId}/${id}`);
  } catch (err) {
    console.error('Failed to load feedback detail', err);
  }
};

const updateStatus = async (status: string) => {
  if (!selectedFeedback.value) return;
  
  try {
    await api.patch(`/v1/feedback/${projectId}/${selectedFeedback.value.id}`, { status });
    selectedFeedback.value.status = status as any;
    
    // Refresh list and stats
    fetchFeedback();
    const newStats = await api.get<ProjectStats>(`/v1/feedback/${projectId}/stats`);
    stats.value = newStats;
  } catch (err) {
    console.error('Failed to update status', err);
  }
};

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'BUG': return Bug;
    case 'FEATURE': return Lightbulb;
    case 'SUPPORT': return HelpCircle;
    default: return MessageSquare;
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case 'BUG': return 'text-error';
    case 'FEATURE': return 'text-warning';
    case 'SUPPORT': return 'text-primary';
    default: return 'text-muted';
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'NEW': return 'bg-blue-500';
    case 'IN_PROGRESS': return 'bg-yellow-500';
    case 'RESOLVED': return 'bg-green-500';
    case 'CLOSED': return 'bg-gray-500';
    default: return 'bg-gray-500';
  }
};

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
  });
};

watch(activeFilter, () => {
  fetchFeedback();
});

onMounted(() => {
  fetchProjectData();
  fetchFeedback();
});
</script>

<template>
  <div class="container project-page">
    <!-- Header -->
    <div class="header mb-lg" v-if="project">
      <button @click="router.push('/dashboard')" class="btn btn-ghost mb-sm pl-0">
        <ArrowLeft :size="18" /> Back to Dashboard
      </button>
      <div class="flex justify-between items-end">
        <div>
          <h1 class="heading-2">{{ project.name }}</h1>
          <p class="text-muted">{{ project.description }}</p>
        </div>
        <div class="stats-overview" v-if="stats">
          <div class="stat-item">
            <span class="stat-num">{{ stats.total }}</span>
            <span class="stat-lbl">Total</span>
          </div>
          <div class="stat-item">
            <span class="stat-num text-error">{{ stats.byType.BUG || 0 }}</span>
            <span class="stat-lbl">Bugs</span>
          </div>
          <div class="stat-item">
            <span class="stat-num text-warning">{{ stats.byType.FEATURE || 0 }}</span>
            <span class="stat-lbl">Ideas</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Filters -->
    <div class="filters mb-lg">
      <button 
        v-for="filter in filters" 
        :key="filter.value"
        @click="activeFilter = filter.value"
        class="filter-tab"
        :class="{ active: activeFilter === filter.value }"
      >
        {{ filter.label }}
      </button>
    </div>

    <!-- List -->
    <div class="feedback-list">
      <div v-if="isFeedbackLoading" class="loading-state">
        <div class="spinner"></div>
      </div>
      
      <div v-else-if="feedbackList.length === 0" class="empty-state">
        <p class="text-muted">No feedback found</p>
      </div>

      <div 
        v-else 
        v-for="item in feedbackList" 
        :key="item.id"
        class="card feedback-item"
        @click="openFeedback(item.id)"
      >
        <div class="feedback-icon" :class="getTypeColor(item.type)">
          <component :is="getTypeIcon(item.type)" :size="20" />
        </div>
        <div class="feedback-content">
          <div class="flex justify-between mb-xs">
            <h4 class="feedback-title">{{ item.title }}</h4>
            <span class="status-dot" :class="getStatusColor(item.status)" :title="item.status"></span>
          </div>
          <div class="feedback-meta">
            <span>{{ new Date(item.createdAt).toLocaleDateString() }}</span>
            <span class="divider">•</span>
            <span>{{ item.type }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Slide-over Panel -->
    <Transition name="slide">
      <div v-if="selectedFeedback" class="slide-over" @click.self="selectedFeedback = null">
        <div class="panel glass-card">
          <div class="panel-header">
            <button @click="selectedFeedback = null" class="btn btn-ghost p-sm">
              <ArrowLeft :size="20" />
            </button>
            <div class="status-actions">
              <select 
                :value="selectedFeedback.status" 
                @change="updateStatus(($event.target as HTMLSelectElement).value)"
                class="status-select"
                :class="getStatusColor(selectedFeedback.status)"
              >
                <option value="NEW">New</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="RESOLVED">Resolved</option>
                <option value="CLOSED">Closed</option>
              </select>
            </div>
          </div>

          <div class="panel-content">
            <div class="flex items-center gap-sm mb-md">
              <span class="type-badge" :class="getTypeColor(selectedFeedback.type)">
                <component :is="getTypeIcon(selectedFeedback.type)" :size="16" />
                {{ selectedFeedback.type }}
              </span>
              <span class="text-muted text-sm">{{ formatDate(selectedFeedback.createdAt) }}</span>
            </div>

            <h2 class="panel-title mb-lg">{{ selectedFeedback.title }}</h2>
            
            <div class="content-box mb-lg">
              {{ selectedFeedback.content }}
            </div>

            <div v-if="selectedFeedback.metadata" class="metadata-section">
              <h4 class="text-muted mb-sm text-sm uppercase tracking-wider">Environment</h4>
              <div class="meta-grid">
                <div class="meta-item" v-if="selectedFeedback.metadata.url">
                  <Globe :size="16" class="text-muted" />
                  <a :href="selectedFeedback.metadata.url" target="_blank" class="text-primary truncate">
                    {{ selectedFeedback.metadata.url }}
                  </a>
                </div>
                <div class="meta-item" v-if="selectedFeedback.metadata.browser">
                  <Monitor :size="16" class="text-muted" />
                  <span>{{ selectedFeedback.metadata.browser }}</span>
                </div>
                <div class="meta-item" v-if="selectedFeedback.metadata.userId">
                  <User :size="16" class="text-muted" />
                  <span>{{ selectedFeedback.metadata.userId }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.project-page {
  position: relative;
  overflow-x: hidden; 
}

.pl-0 { padding-left: 0; }

.header {
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 1.5rem;
}

.heading-2 { font-size: 2rem; }

.stats-overview {
  display: flex;
  gap: 2rem;
}

.stat-item {
  text-align: right;
}

.stat-num {
  display: block;
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1;
}

.stat-lbl {
  font-size: 0.8rem;
  color: var(--color-text-muted);
}

.text-error { color: var(--color-error); }
.text-warning { color: var(--color-warning); }
.text-primary { color: var(--color-primary); }

.filters {
  display: flex;
  gap: 0.5rem;
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 1px;
}

.filter-tab {
  background: none;
  border: none;
  color: var(--color-text-muted);
  padding: 0.5rem 1rem;
  cursor: pointer;
  font-weight: 500;
  border-bottom: 2px solid transparent;
  transition: all 0.2s;
}

.filter-tab:hover { color: var(--color-text); }
.filter-tab.active {
  color: var(--color-primary);
  border-bottom-color: var(--color-primary);
}

.feedback-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.feedback-item {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  cursor: pointer;
  transition: transform 0.2s, background-color 0.2s;
}

.feedback-item:hover {
  background: rgba(30, 41, 59, 0.8);
  transform: translateX(4px);
}

.feedback-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.feedback-content {
  flex: 1;
}

.feedback-title {
  font-weight: 600;
  font-size: 1rem;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  box-shadow: 0 0 8px currentColor;
}

.bg-blue-500 { background-color: #3b82f6; color: #3b82f6; } /* NEW */
.bg-yellow-500 { background-color: #eab308; color: #eab308; } /* IN_PROGRESS */
.bg-green-500 { background-color: #22c55e; color: #22c55e; } /* RESOLVED */
.bg-gray-500 { background-color: #6b7280; color: #6b7280; } /* CLOSED */

.feedback-meta {
  font-size: 0.85rem;
  color: var(--color-text-muted);
  display: flex;
  gap: 0.5rem;
}

/* Slide-over */
.slide-over {
  position: fixed;
  top: 70px; /* Navbar height */
  right: 0;
  bottom: 0;
  width: 100%;
  max-width: 600px;
  z-index: 50;
  display: flex;
  justify-content: flex-end;
}

.panel {
  width: 100%;
  height: 100%;
  background: #141b2d; /* Slightly lighter than bg */
  border-left: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  box-shadow: -10px 0 30px rgba(0, 0, 0, 0.5);
  overflow-y: auto;
}

.panel-header {
  padding: 1rem;
  border-bottom: 1px solid var(--color-border);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.panel-content {
  padding: 2rem;
}

.status-select {
  padding: 0.5rem 2rem 0.5rem 1rem; /* Extra right padding for arrow */
  border-radius: var(--radius-full);
  border: none;
  font-weight: 600;
  color: white; /* Text color on colored background */
  cursor: pointer;
  text-align: center;
  appearance: none; /* Remove default arrow */
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 0.7rem center;
  background-size: 1em;
}

.type-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  font-size: 0.9rem;
  padding: 0.25rem 0.75rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: var(--radius-md);
}

.panel-title {
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.3;
}

.content-box {
  background: rgba(0, 0, 0, 0.2);
  padding: 1.5rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  white-space: pre-wrap;
  color: var(--color-text);
  font-family: inherit;
  line-height: 1.6;
}

.metadata-section {
  border-top: 1px solid var(--color-border);
  padding-top: 1.5rem;
}

.meta-grid {
  display: grid;
  gap: 0.75rem;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.9rem;
  background: rgba(255, 255, 255, 0.02);
  padding: 0.5rem;
  border-radius: var(--radius-sm);
}

.truncate {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 300px;
}

/* Transitions */
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
  opacity: 0;
}

.spinner {
  width: 30px;
  height: 30px;
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 2rem auto;
}
</style>
