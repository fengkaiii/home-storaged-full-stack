import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLocations } from '../hooks/useLocations';
import BackButton from '../components/BackButton';
import type { Location } from '../types/index';

function RoomDetail() {
  const { roomId } = useParams<{ roomId: string }>();
  const roomIdNum = Number(roomId);
  const { locations, loading, error, loadLocations, createLocation, updateLocation, deleteLocation } = useLocations(roomIdNum);
  const [showModal, setShowModal] = useState(false);
  const [editingLocation, setEditingLocation] = useState<Location | null>(null);
  const [formData, setFormData] = useState({ name: '', description: '' });

  useEffect(() => {
    if (roomId) {
      loadLocations(roomIdNum);
    }
  }, [roomId, roomIdNum, loadLocations]);

  const openModal = (location?: Location) => {
    if (location) {
      setEditingLocation(location);
      setFormData({ name: location.name, description: location.description || '' });
    } else {
      setEditingLocation(null);
      setFormData({ name: '', description: '' });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingLocation(null);
    setFormData({ name: '', description: '' });
  };

  const handleSubmit = async () => {
    if (!formData.name.trim()) return;
    if (editingLocation) {
      await updateLocation(roomIdNum, editingLocation.id, {
        name: formData.name.trim(),
        description: formData.description.trim() || undefined
      });
    } else {
      await createLocation(roomIdNum, {
        room_id: roomIdNum,
        name: formData.name.trim(),
        description: formData.description.trim() || undefined
      });
    }
    closeModal();
  };

  const handleDelete = async (location: Location) => {
    if (confirm(`确定要删除位置"${location.name}"吗？\n该位置下的所有物品都将被删除。`)) {
      await deleteLocation(roomIdNum, location.id);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 pb-24">
      {/* Back navigation */}
      <BackButton />

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">位置管理</h1>
        <p className="text-slate-400">管理房间内的收纳位置</p>
      </div>

      {/* Stats */}
      <div className="glass-card p-4 mb-8 flex items-center gap-4">
        <div className="icon-container">
          <span>📍</span>
        </div>
        <div>
          <div className="text-2xl font-bold gradient-text">{locations?.length ?? 0}</div>
          <div className="text-slate-400 text-sm">个位置</div>
        </div>
      </div>

      {loading && (
        <div className="flex justify-center items-center h-48">
          <div className="w-10 h-10 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
        </div>
      )}

      {error && (
        <div className="glass-card p-6 text-center">
          <div className="text-red-400">错误: {error}</div>
        </div>
      )}

      {!loading && !error && !locations?.length ? (
        <div className="empty-state glass-card">
          <div className="empty-state-icon">📍</div>
          <div className="text-lg mb-2">还没有位置</div>
          <div className="text-slate-500 text-sm">点击右下角按钮添加位置</div>
        </div>
      ) : !loading && !error && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {locations?.map((location, index) => (
            <div
              key={location.id}
              className="glass-card p-5 animate-fade-in flex items-center justify-between gap-2"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <Link to={`/locations/${location.id}`} className="flex-1 min-w-0">
                <div className="flex items-center gap-4">
                  <div className="icon-container shrink-0">
                    <span>📍</span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-lg text-white truncate">
                      {location.name}
                    </h3>
                    {location.description && (
                      <p className="text-slate-400 text-sm mt-1 truncate">{location.description}</p>
                    )}
                  </div>
                </div>
              </Link>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={(e) => { e.preventDefault(); openModal(location); }}
                  className="p-2 rounded-lg text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button
                  onClick={(e) => { e.preventDefault(); handleDelete(location); }}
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
      <button onClick={() => openModal()} className="fab">+</button>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={closeModal}>
          <div
            className="glass-card p-6 w-full max-w-md animate-fade-in"
            onClick={e => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold mb-6 gradient-text">
              {editingLocation ? '编辑位置' : '添加位置'}
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-slate-400 mb-2">位置名称</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="input-modern"
                  placeholder="例如：衣柜、书架..."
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
                {editingLocation ? '保存' : '添加'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default RoomDetail;
