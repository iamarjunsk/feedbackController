<script setup lang="ts">
import { ArrowRight, Code, Zap, Shield } from 'lucide-vue-next';
</script>

<template>
  <div class="landing-page">
    <div class="hero">
      <div class="container hero-content">
        <h1 class="hero-title">
          Feedback management <br />
          <span class="text-gradient">reimagined for devs</span>
        </h1>
        <p class="hero-subtitle">
          The headless feedback SDK that connects your users directly to your issue tracker.
          Zero UI limitations. Pure API power.
        </p>
        <div class="hero-actions">
          <NuxtLink to="/register" class="btn btn-primary btn-lg">
            <span>Start Building Free</span>
            <ArrowRight :size="20" />
          </NuxtLink>
          <a href="http://localhost:3000/api" target="_blank" class="btn btn-ghost btn-lg">
            View API Docs
          </a>
        </div>
      </div>
    </div>

    <div class="features container">
      <div class="feature-card">
        <div class="icon-box">
          <Code :size="32" />
        </div>
        <h3>Headless API</h3>
        <p class="text-muted">A simple REST API to collect feedback. Build your own UI forms exactly how you want them.</p>
      </div>

      <div class="feature-card">
        <div class="icon-box">
          <Zap :size="32" />
        </div>
        <h3>Real-time Alerts</h3>
        <p class="text-muted">Get notified instantly when critical bugs are reported. Never miss a user issue again.</p>
      </div>

      <div class="feature-card">
        <div class="icon-box">
          <Shield :size="32" />
        </div>
        <h3>Secure by Design</h3>
        <p class="text-muted">Project-scoped API keys and JWT authentication ensure your data remains safe and private.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.landing-page {
  padding-bottom: 4rem;
}

.hero {
  padding: 6rem 0;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%);
  z-index: -1;
  filter: blur(60px);
}

.hero-title {
  font-size: 4rem;
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 1.5rem;
  letter-spacing: -0.02em;
}

.text-gradient {
  background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-subtitle {
  font-size: 1.25rem;
  color: var(--color-text-muted);
  max-width: 600px;
  margin: 0 auto 2.5rem;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.btn-lg {
  padding: 0.875rem 2rem;
  font-size: 1.125rem;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 4rem;
}

.feature-card {
  background: rgba(30, 41, 59, 0.3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 2rem;
  transition: transform 0.3s;
}

.feature-card:hover {
  transform: translateY(-5px);
  background: rgba(30, 41, 59, 0.5);
  border-color: var(--color-primary);
}

.icon-box {
  width: 60px;
  height: 60px;
  background: rgba(99, 102, 241, 0.1);
  color: var(--color-primary);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
}

h3 {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
}
</style>
