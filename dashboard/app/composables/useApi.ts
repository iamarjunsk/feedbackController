export const useApi = () => {
  const config = useRuntimeConfig();
  const router = useRouter();
  
  // Base URL for API - hardcoded for MVP, ideally from config
  const baseURL = 'http://localhost:3000';

  const request = async <T>(url: string, options: any = {}) => {
    const token = localStorage.getItem('token');
    
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await $fetch<T>(`${baseURL}${url}`, {
        ...options,
        headers,
      });
      return response;
    } catch (error: any) {
      if (error.response?.status === 401) {
        // Token expired or invalid
        localStorage.removeItem('token');
        router.push('/login');
      }
      throw error;
    }
  };

  return {
    get: <T>(url: string) => request<T>(url, { method: 'GET' }),
    post: <T>(url: string, body: any) => request<T>(url, { method: 'POST', body }),
    patch: <T>(url: string, body: any) => request<T>(url, { method: 'PATCH', body }),
    delete: <T>(url: string) => request<T>(url, { method: 'DELETE' }),
  };
};
