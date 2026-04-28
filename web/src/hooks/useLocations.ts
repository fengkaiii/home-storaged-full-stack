import { useState, useCallback } from 'react';
import { locationApi } from '../services/api';
import type { Location, CreateLocationRequest, UpdateLocationRequest } from '../types/index';

export function useLocations(_roomId: number | null) {
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadLocations = useCallback(async (id: number) => {
    try {
      setLoading(true);
      setError(null);
      const response = await locationApi.getByRoomId(id);
      setLocations(response.data ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : '加载失败');
    } finally {
      setLoading(false);
    }
  }, []);

  const createLocation = useCallback(async (roomId: number, data: CreateLocationRequest, reload = true) => {
    try {
      await locationApi.create(data);
      if (reload) {
        await loadLocations(roomId);
      }
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : '创建失败');
      return false;
    }
  }, [loadLocations]);

  const updateLocation = useCallback(async (roomId: number, id: number, data: UpdateLocationRequest, reload = true) => {
    try {
      await locationApi.update(id, data);
      if (reload) {
        await loadLocations(roomId);
      }
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : '更新失败');
      return false;
    }
  }, [loadLocations]);

  const deleteLocation = useCallback(async (roomId: number, id: number, reload = true) => {
    try {
      await locationApi.delete(id);
      if (reload) {
        await loadLocations(roomId);
      }
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : '删除失败');
      return false;
    }
  }, [loadLocations]);

  return { locations, loading, error, loadLocations, createLocation, updateLocation, deleteLocation };
}