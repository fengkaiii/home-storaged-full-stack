import axios from 'axios';
import type { Room, Location, Item, Image, CreateRoomRequest, UpdateRoomRequest, CreateLocationRequest, UpdateLocationRequest, CreateItemRequest, UpdateItemRequest } from '../types/index';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

interface ApiResponse<T> {
  code: number;
  data: T;
  message: string;
}

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 响应拦截器，解包后端返回的 {code, data, message} 结构
api.interceptors.response.use(
  (response) => {
    const res = response.data as ApiResponse<unknown>;
    if (res.code === 0) {
      return { ...response, data: res.data };
    }
    return Promise.reject(new Error(res.message || '请求失败'));
  },
  (error) => Promise.reject(error)
);

// Room API
export const roomApi = {
  getAll: () => api.get<Room[]>('/rooms'),
  getById: (id: number) => api.get<Room>(`/rooms/${id}`),
  create: (data: CreateRoomRequest) => api.post<Room>('/rooms', data),
  update: (id: number, data: UpdateRoomRequest) => api.put<Room>(`/rooms/${id}`, data),
  delete: (id: number) => api.delete(`/rooms/${id}`),
};

// Location API
export const locationApi = {
  getByRoomId: (roomId: number) => api.get<Location[]>(`/rooms/${roomId}/locations`),
  getById: (id: number) => api.get<Location>(`/locations/${id}`),
  create: (data: CreateLocationRequest) => api.post<Location>('/locations', data),
  update: (id: number, data: UpdateLocationRequest) => api.put<Location>(`/locations/${id}`, data),
  delete: (id: number) => api.delete(`/locations/${id}`),
};

// Item API
export const itemApi = {
  getByLocationId: (locationId: number) => api.get<Item[]>(`/locations/${locationId}/items`),
  getById: (id: number) => api.get<Item>(`/items/${id}`),
  search: (keyword: string) => api.get<Item[]>('/items/search', { params: { keyword } }),
  create: (data: CreateItemRequest) => api.post<Item>('/items', data),
  update: (id: number, data: UpdateItemRequest) => api.put<Item>(`/items/${id}`, data),
  delete: (id: number) => api.delete(`/items/${id}`),
};

// Image API
export const imageApi = {
  getByItemId: (itemId: number) => api.get<Image[]>(`/items/${itemId}/images`),
  delete: (id: number) => api.delete(`/images/${id}`),
};

export default api;