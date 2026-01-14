<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { Plus, Folder, MoreVertical, Copy, RefreshCw } from 'lucide-vue-next';

interface Project {
  id: string;
  name: string;
  description: string;
  feedbackCount: number;
  apiKey: string;
  createdAt: string;
}

const api = useApi();
const router = useRouter();
const projects = ref<Project[]>([]);
const isLoading = ref(true);
const showCreateModal = ref(false);

const newProject = ref({
  name: '',
  description: '',
});

const isCreating = ref(false);

const fetchProjects = async () => {
  try {
    projects.value = await api.get<Project[]>('/v1/projects');
  } catch (err) {
    console.error('Failed to fetch projects', err);
  } finally {
    isLoading.value = false;
  }
};

onMounted(fetchProjects);

const createProject = async () => {
  isCreating.value = true;
  try {
    await api.post('/v1/projects', newProject.value);
    showCreateModal.value = false;
    newProject.value = { name: '', description: '' };
    await fetchProjects();
  } catch (err) {
    console.error('Failed to create project', err);
  } finally {
    isCreating.value = false;
  }
};

const copyApiKey = (key: string) => {
  navigator.clipboard.writeText(key);
  // Could add a toast notification here
};

const navigateToProject = (id: string) => {
  router.push(`/projects/${id}`);
};
</script>

<template>
  <div class="container dashboard-page">
    <div class="header">
      <div>
        <h1 class="heading-2">Dashboard</h1>
        <p class="text-muted">Manage your projects and feedback</p>
      </div>
      <button @click="showCreateModal = true" class="btn btn-primary">
        <Plus :size="20" />
        <span>New Project</span>
      </button>
    </div>

    <div v-if="isLoading" class="loading-state">
      <div class="spinner"></div>
    </div>

    <div v-else-if="projects.length === 0" class="empty-state">
      <div class="empty-icon">
        <Folder :size="48" style="opacity: 0.5" />
      </div>
      <h3>No projects yet</h3>
      <p class="text-muted mb-lg">Create your first project to start collecting feedback</p>
      <button @click="showCreateModal = true" class="btn btn-primary">
        Create Project
      </button>
    </div>

    <div v-else class="project-grid">
      <div 
        v-for="project in projects" 
        :key="project.id" 
        class="card project-card"
        @click="navigateToProject(project.id)"
      >
        <div class="card-header">
          <div class="project-icon">
            <span class="icon-text">{{ project.name.substring(0, 2).toUpperCase() }}</span>
          </div>
          <div class="more-options">
            <MoreVertical :size="20" class="text-muted" />
          </div>
        </div>
        
        <h3 class="project-title">{{ project.name }}</h3>
        <p class="project-desc">{{ project.description || 'No description' }}</p>
        
        <div class="project-stats">
          <div class="stat-badge">
            <span class="stat-value">{{ project.feedbackCount }}</span>
            <span class="stat-label">Feedbacks</span>
          </div>
        </div>

        <div class="api-key-section" @click.stop>
          <code class="api-key">{{ project.apiKey.substring(0, 12) }}...</code>
          <button @click="copyApiKey(project.apiKey)" class="btn-icon" title="Copy API Key">
            <Copy :size="14" />
          </button>
        </div>
      </div>
    </div>

    <!-- Create Modal -->
    <div v-if="showCreateModal" class="modal-overlay" @click.self="showCreateModal = false">
      <div class="glass-card modal-content">
        <h2 class="mb-lg">Create Project</h2>
        <form @submit.prevent="createProject">
          <div class="form-group mb-md">
            <label class="label">Project Name</label>
            <input v-model="newProject.name" type="text" class="input" placeholder="My Awesome App" required />
          </div>
          <div class="form-group mb-xl">
            <label class="label">Description</label>
            <textarea v-model="newProject.description" class="input" rows="3" placeholder="What is this project about?"></textarea>
          </div>
          <div class="modal-actions">
            <button type="button" @click="showCreateModal = false" class="btn btn-ghost">Cancel</button>
            <button type="submit" class="btn btn-primary" :disabled="isCreating">
              {{ isCreating ? 'Creating...' : 'Create Project' }}
            </button>
          </div>
        </form>
      </div>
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

.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.project-card {
  cursor: pointer;
  transition: transform 0.2s, border-color 0.2s;
  position: relative;
  overflow: hidden;
}

.project-card:hover {
  transform: translateY(-4px);
  border-color: var(--color-primary);
}

.card-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.project-icon {
  width: 48px;
  height: 48px;
  background: rgba(99, 102, 241, 0.1);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-text {
  font-weight: 700;
  color: var(--color-primary);
}

.project-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.project-desc {
  color: var(--color-text-muted);
  font-size: 0.9rem;
  margin-bottom: 1.5rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  height: 2.7rem; 
}

.project-stats {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
}

.stat-badge {
  background: rgba(255, 255, 255, 0.05);
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-full);
  font-size: 0.8rem;
  display: flex;
  gap: 0.5rem;
}

.stat-value { font-weight: 700; color: var(--color-text); }
.stat-label { color: var(--color-text-muted); }

.api-key-section {
  background: rgba(0, 0, 0, 0.3);
  padding: 0.5rem 0.75rem;
  border-radius: var(--radius-sm);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.api-key {
  font-family: monospace;
  font-size: 0.8rem;
  color: var(--color-text-muted);
}

.btn-icon {
  background: none;
  border: none;
  color: var(--color-text-muted);
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
}

.btn-icon:hover {
  background: rgba(255, 255, 255, 0.1);
  color: var(--color-text);
}

.empty-state {
  text-align: center;
  padding: 4rem 0;
  background: rgba(30, 41, 59, 0.3);
  border-radius: var(--radius-lg);
  border: 1px dashed var(--color-border);
}

.empty-icon {
  margin-bottom: 1.5rem;
}

/* Modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  width: 100%;
  max-width: 500px;
  padding: 2rem;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(99, 102, 241, 0.3);
  border-radius: 50%;
  border-top-color: var(--color-primary);
  animation: spin 1s ease-in-out infinite;
  margin: 3rem auto;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
