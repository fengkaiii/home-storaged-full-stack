import { useState, useEffect, useCallback } from 'react';
import { roomApi } from '../services/api';
import type { Room, CreateRoomRequest, UpdateRoomRequest } from '../types/index';

export function useRooms() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadRooms = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await roomApi.getAll();
      setRooms(response.data ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : '加载失败');
    } finally {
      setLoading(false);
    }
  }, []);

  const createRoom = useCallback(async (data: CreateRoomRequest, reload = true) => {
    try {
      await roomApi.create(data);
      if (reload) {
        await loadRooms();
      }
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : '创建失败');
      return false;
    }
  }, [loadRooms]);

  const updateRoom = useCallback(async (id: number, data: UpdateRoomRequest, reload = true) => {
    try {
      await roomApi.update(id, data);
      if (reload) {
        await loadRooms();
      }
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : '更新失败');
      return false;
    }
  }, [loadRooms]);

  const deleteRoom = useCallback(async (id: number, reload = true) => {
    try {
      await roomApi.delete(id);
      if (reload) {
        await loadRooms();
      }
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : '删除失败');
      return false;
    }
  }, [loadRooms]);

  useEffect(() => {
    loadRooms();
  }, [loadRooms]);

  return { rooms, loading, error, createRoom, updateRoom, deleteRoom, loadRooms };
}