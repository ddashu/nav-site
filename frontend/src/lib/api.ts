import axios from 'axios';
import { Category, Website, Stats } from '@/types';

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

// 添加响应拦截器处理错误
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

// 分类相关 API
export const categoryApi = {
  getAll: () => api.get<Category[]>('/categories').then(res => res.data),
  create: (data: Partial<Category>) => api.post<Category>('/admin/categories', data).then(res => res.data),
  update: (id: number, data: Partial<Category>) => api.put<Category>(`/admin/categories/${id}`, data).then(res => res.data),
  delete: (id: number) => api.delete(`/admin/categories/${id}`).then(res => res.data),
};

// 网站相关 API
export const websiteApi = {
  getAll: (categoryId?: number) => {
    const params = categoryId ? { category_id: categoryId } : {};
    return api.get<Website[]>('/websites', { params }).then(res => res.data);
  },
  getById: (id: number) => api.get<Website>(`/websites/${id}`).then(res => res.data),
  recordClick: (id: number) => api.post(`/websites/${id}/click`).then(res => res.data),
  create: (data: Partial<Website>) => api.post<Website>('/admin/websites', data).then(res => res.data),
  update: (id: number, data: Partial<Website>) => api.put<Website>(`/admin/websites/${id}`, data).then(res => res.data),
  delete: (id: number) => api.delete(`/admin/websites/${id}`).then(res => res.data),
};

// 统计数据 API
export const statsApi = {
  getStats: () => api.get<Stats>('/admin/stats').then(res => res.data),
};

// 认证相关 API
export const authApi = {
  login: (username: string, password: string) => 
    api.post('/auth/login', { username, password }).then(res => res.data),
  logout: () => api.post('/auth/logout').then(res => res.data),
};

export default api;
