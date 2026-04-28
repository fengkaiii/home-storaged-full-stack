import { useState, useCallback } from 'react';
import { itemApi } from '../services/api';
import type { Item, CreateItemRequest, UpdateItemRequest } from '../types/index';

export function useItems() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchResults, setSearchResults] = useState<Item[]>([]);

  const loadItems = useCallback(async (locationId: number) => {
    try {
      setLoading(true);
      setError(null);
      const response = await itemApi.getByLocationId(locationId);
      setItems(response.data ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : '加载失败');
    } finally {
      setLoading(false);
    }
  }, []);

  const searchItems = useCallback(async (keyword: string) => {
    try {
      setLoading(true);
      setError(null);
      const response = await itemApi.search(keyword);
      setSearchResults(response.data ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : '搜索失败');
    } finally {
      setLoading(false);
    }
  }, []);

  const createItem = useCallback(async (locationId: number, data: CreateItemRequest, reload = true) => {
    try {
      await itemApi.create(data);
      if (reload) {
        await loadItems(locationId);
      }
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : '创建失败');
      return false;
    }
  }, [loadItems]);

  const updateItem = useCallback(async (locationId: number, id: number, data: UpdateItemRequest, reload = true) => {
    try {
      await itemApi.update(id, data);
      if (reload) {
        await loadItems(locationId);
      }
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : '更新失败');
      return false;
    }
  }, [loadItems]);

  const deleteItem = useCallback(async (locationId: number, id: number, reload = true) => {
    try {
      await itemApi.delete(id);
      if (reload) {
        await loadItems(locationId);
      }
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : '删除失败');
      return false;
    }
  }, [loadItems]);

  return {
    items,
    loading,
    error,
    searchResults,
    loadItems,
    searchItems,
    createItem,
    updateItem,
    deleteItem,
  };
}