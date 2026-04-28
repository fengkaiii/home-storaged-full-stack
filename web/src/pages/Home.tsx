import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useRooms } from '../hooks/useRooms';
import type { Room } from '../types/index';

function Home() {
  const { rooms, loading, error, createRoom, updateRoom, deleteRoom } = useRooms();
  const [showModal, setShowModal] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [formData, setFormData] = useState({ name: '', description: '' });

  const openModal = (room?: Room) => {
    if (room) {
      setEditingRoom(room);
      setFormData({ name: room.name, description: room.description || '' });
    } else {
      setEditingRoom(null);
      setFormData({ name: '', description: '' });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingRoom(null);
    setFormData({ name: '', description: '' });
  };

  const handleSubmit = async () => {
    if (!formData.name.trim()) return;
    if (editingRoom) {
      await updateRoom(editingRoom.id, {
        name: formData.name.trim(),
        description: formData.description.trim() || undefined
      });
    } else {
      await createRoom({
        name: formData.name.trim(),
        description: formData.description.trim() || undefined
      });
    }
    closeModal();
  };

  const handleDelete = async (room: Room) => {
    if (confirm(`确定要删除房间"${room.name}"吗？\n该房间下的所有位置和物品都将被删除。`)) {
      await deleteRoom(room.id);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
          <span className="text-slate-400">加载中...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto p-4">
        <div className="glass-card p-6 text-center">
          <div className="text-red-400 mb-2">加载失败</div>
          <div className="text-slate-500 text-sm">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4 pb-24">
      {/* Hero section */}
      <div className="text-center py-12 mb-8">
        <h1 className="text-4xl font-bold mb-4">
          <span className="gradient-text">智能收纳</span>
          <span className="text-slate-300">管理系统</span>
        </h1>
        <p className="text-slate-400 max-w-md mx-auto">
          让每一件物品都有迹可循，告别翻箱倒柜的烦恼
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-bold gradient-text">{rooms?.length ?? 0}</div>
          <div className="text-slate-400 text-sm">房间</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-bold gradient-text">-</div>
          <div className="text-slate-400 text-sm">位置</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-bold gradient-text">-</div>
          <div className="text-slate-400 text-sm">物品</div>
        </div>
      </div>

      {/* Room list */}
      {!rooms?.length ? (
        <div className="empty-state glass-card">
          <div className="empty-state-icon">🏠</div>
          <div className="text-lg mb-2">还没有房间</div>
          <div className="text-slate-500 text-sm mb-6">点击右下角按钮添加你的第一个房间</div>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rooms?.map((room, index) => (
            <div
              key={room.id}
              className="glass-card p-5 animate-fade-in flex items-center justify-between gap-2"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <Link to={`/rooms/${room.id}`} className="flex-1 min-w-0">
                <div className="flex items-center gap-4">
                  <div className="icon-container shrink-0">
                    <span>🏠</span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-lg text-white truncate">
                      {room.name}
                    </h3>
                    {room.description && (
                      <p className="text-slate-400 text-sm mt-1 truncate">{room.description}</p>
                    )}
                  </div>
                </div>
              </Link>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={(e) => { e.preventDefault(); openModal(room); }}
                  className="p-2 rounded-lg text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button
                  onClick={(e) => { e.preventDefault(); handleDelete(room); }}
                  className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* FAB */}
      <button onClick={() => openModal()} className="fab">
        +
      </button>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={closeModal}>
          <div
            className="glass-card p-6 w-full max-w-md animate-fade-in"
            onClick={e => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold mb-6 gradient-text">
              {editingRoom ? '编辑房间' : '添加房间'}
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-slate-400 mb-2">房间名称</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="input-modern"
                  placeholder="例如：客厅、卧室..."
                  autoFocus
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">描述（可选）</label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  className="input-modern"
                  placeholder="添加备注信息"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={closeModal} className="bg-indigo-500/30 text-indigo-300 border border-indigo-500/50 flex-1 py-2 px-4 rounded-lg hover:bg-indigo-500/50 transition-colors font-medium">取消</button>
              <button onClick={handleSubmit} className="btn-primary flex-1">
                {editingRoom ? '保存' : '添加'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;