<script setup lang="ts">
import { LayoutDashboard, LogOut, Github, Layers } from 'lucide-vue-next';

// In a real app, we'd check auth state here
const router = useRouter();
const isLoggedIn = ref(false); // This will be connected to auth store later

onMounted(() => {
  const token = localStorage.getItem('token');
  isLoggedIn.value = !!token;
});

const handleLogout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  isLoggedIn.value = false;
  router.push('/login');
};
</script>

<template>
  <div class="app-layout">
    <header class="navbar">
      <div class="container navbar-content">
        <NuxtLink to="/" class="brand">
          <div class="logo-icon">
            <Layers :size="24" color="white" />
          </div>
          <span class="brand-text">FeedbackFlow</span>
        </NuxtLink>

        <nav class="nav-links" v-if="isLoggedIn">
          <NuxtLink to="/dashboard" class="nav-item" active-class="active">Dashboard</NuxtLink>
          <NuxtLink to="/email-logs" class="nav-item" active-class="active">Email Logs</NuxtLink>
        </nav>

        <div class="nav-actions">
          <template v-if="isLoggedIn">
            <button @click="handleLogout" class="btn btn-ghost">
              <LogOut :size="18" />
              <span>Sign Out</span>
            </button>
          </template>
          <template v-else>
            <NuxtLink to="/login" class="btn btn-ghost">Sign In</NuxtLink>
            <NuxtLink to="/register" class="btn btn-primary">Get Started</NuxtLink>
          </template>
        </div>
      </div>
    </header>

    <main class="main-content">
      <slot />
    </main>

    <footer class="footer">
      <div class="container footer-content">
        <p class="text-muted">© 2024 FeedbackFlow. Built with NestJS & Nuxt.</p>
        <a href="https://github.com" target="_blank" class="social-link">
          <Github :size="18" />
        </a>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.navbar {
  height: 70px;
  border-bottom: 1px solid var(--color-border);
  background: rgba(15, 23, 42, 0.8);
  backdrop-filter: blur(12px);
  position: sticky;
  top: 0;
  z-index: 100;
}

.navbar-content {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 700;
  font-size: 1.25rem;
}

.logo-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 6px -1px rgba(99, 102, 241, 0.3);
}

.nav-links {
  display: flex;
  gap: 2rem;
}

.nav-item {
  color: var(--color-text-muted);
  font-weight: 500;
  transition: color 0.2s;
  position: relative;
}

.nav-item:hover, .nav-item.active {
  color: var(--color-text);
}

.nav-item.active::after {
  content: '';
  position: absolute;
  bottom: -24px;
  left: 0;
  width: 100%;
  height: 2px;
  background: var(--color-primary);
  box-shadow: 0 -2px 10px var(--color-primary);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.main-content {
  flex: 1;
  padding: 2rem 0;
}

.footer {
  border-top: 1px solid var(--color-border);
  padding: 2rem 0;
  margin-top: auto;
  background: var(--color-surface);
}

.footer-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.social-link {
  color: var(--color-text-muted);
  transition: color 0.2s;
}

.social-link:hover {
  color: var(--color-text);
}
</style>
