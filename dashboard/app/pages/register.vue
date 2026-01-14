<script setup lang="ts">
import { ref } from 'vue';

const router = useRouter();
const api = useApi();

const form = ref({
  name: '',
  email: '',
  password: '',
});

const isLoading = ref(false);
const error = ref('');

const handleSubmit = async () => {
  isLoading.value = true;
  error.value = '';

  try {
    const response = await api.post<{ accessToken: string; user: any }>('/auth/register', form.value);
    
    // Save token and user info
    localStorage.setItem('token', response.accessToken);
    localStorage.setItem('user', JSON.stringify(response.user));
    
    // Redirect to dashboard
    router.push('/dashboard');
  } catch (err: any) {
    error.value = err.response?._data?.message || 'Failed to register';
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div class="auth-page flex-center">
    <div class="glass-card auth-card">
      <h1 class="heading-1 text-center">Create Account</h1>
      <p class="text-muted text-center mb-xl">Start collecting feedback today</p>

      <form @submit.prevent="handleSubmit">
        <div class="form-group mb-md">
          <label class="label">Full Name</label>
          <input 
            v-model="form.name" 
            type="text" 
            class="input" 
            placeholder="John Doe"
            required
          />
        </div>

        <div class="form-group mb-md">
          <label class="label">Email Address</label>
          <input 
            v-model="form.email" 
            type="email" 
            class="input" 
            placeholder="you@example.com"
            required
          />
        </div>

        <div class="form-group mb-lg">
          <label class="label">Password</label>
          <input 
            v-model="form.password" 
            type="password" 
            class="input" 
            placeholder="At least 6 characters"
            minlength="6"
            required
          />
        </div>

        <div v-if="error" class="error-msg mb-md">
          {{ error }}
        </div>

        <button type="submit" class="btn btn-primary w-full" :disabled="isLoading">
          <span v-if="isLoading">Creating account...</span>
          <span v-else>Sign Up</span>
        </button>
      </form>

      <div class="text-center mt-lg">
        <p class="text-muted text-sm">
          Already have an account? 
          <NuxtLink to="/login" class="text-primary hover:underline">Sign in</NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.auth-page {
  min-height: calc(100vh - 200px); /* Adjust for header/footer */
}

.auth-card {
  width: 100%;
  max-width: 450px;
  padding: 3rem 2rem;
}

.mb-md { margin-bottom: 1rem; }
.mb-lg { margin-bottom: 1.5rem; }
.mb-xl { margin-bottom: 2rem; }
.mt-lg { margin-top: 1.5rem; }

.w-full { width: 100%; }
.text-center { text-align: center; }
.text-sm { font-size: 0.875rem; }
.text-primary { color: var(--color-primary); }
.hover\:underline:hover { text-decoration: underline; }

.heading-1 {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.error-msg {
  color: var(--color-error);
  font-size: 0.875rem;
  background: rgba(239, 68, 68, 0.1);
  padding: 0.75rem;
  border-radius: var(--radius-md);
  border: 1px solid rgba(239, 68, 68, 0.2);
}
</style>
