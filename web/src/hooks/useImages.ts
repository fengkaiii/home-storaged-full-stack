import { useState, useCallback } from 'react';
import { imageApi } from '../services/api';
import type { Image } from '../types/index';

export function useImages(_itemId: number | null) {
  const [images, setImages] = useState<Image[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadImages = useCallback(async (id: number) => {
    try {
      setLoading(true);
      setError(null);
      const response = await imageApi.getByItemId(id);
      setImages(response.data ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : '加载失败');
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteImage = useCallback(async (itemId: number, id: number, reload = true) => {
    try {
      await imageApi.delete(id);
      if (reload) {
        await loadImages(itemId);
      }
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : '删除失败');
      return false;
    }
  }, [loadImages]);

  return { images, loading, error, loadImages, deleteImage };
}

// 将文件转换为 base64
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // 移除 data:image/xxx;base64, 前缀
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = (error) => reject(error);
  });
}