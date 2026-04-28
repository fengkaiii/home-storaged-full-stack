import { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useItems } from '../hooks/useItems';
import { useImages, fileToBase64 } from '../hooks/useImages';
import BackButton from '../components/BackButton';
import type { Item, ImageInput } from '../types/index';

function LocationDetail() {
  const { locationId } = useParams<{ locationId: string }>();
  const locationIdNum = Number(locationId);
  const { items, loading, error, loadItems, createItem, updateItem, deleteItem } = useItems();
  const { images, loadImages } = useImages(null);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  const [formData, setFormData] = useState({ name: '', description: '', quantity: 1, tags: '' });
  const [imageList, setImageList] = useState<{ base64: string; preview: string }[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (locationId) {
      loadItems(locationIdNum);
    }
  }, [locationId, locationIdNum, loadItems]);

  const openModal = async (item?: Item) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        name: item.name,
        description: item.description || '',
        quantity: item.quantity,
        tags: item.tags || ''
      });
      // 加载现有图片
      await loadImages(item.id);
      const existingImages = images.map(img => ({
        base64: img.base64_data,
        preview: `data:image/jpeg;base64,${img.base64_data}`
      }));
      setImageList(existingImages);
    } else {
      setEditingItem(null);
      setFormData({ name: '', description: '', quantity: 1, tags: '' });
      setImageList([]);
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingItem(null);
    setFormData({ name: '', description: '', quantity: 1, tags: '' });
    setImageList([]);
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    for (const file of Array.from(files)) {
      if (imageList.length >= 5) {
        alert('最多上传5张图片');
        break;
      }
      const base64 = await fileToBase64(file);
      setImageList(prev => [...prev, {
        base64,
        preview: `data:image/jpeg;base64,${base64}`
      }]);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeImage = (index: number) => {
    setImageList(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!formData.name.trim()) return;

    const imagesData: ImageInput[] = imageList.map(img => ({
      base64_data: img.base64,
      file_name: 'image.jpg'
    }));

    if (editingItem) {
      await updateItem(locationIdNum, editingItem.id, {
        name: formData.name.trim(),
        description: formData.description.trim() || undefined,
        quantity: formData.quantity,
        tags: formData.tags.trim() || undefined,
        images: imagesData
      });
    } else {
      await createItem(locationIdNum, {
        location_id: locationIdNum,
        name: formData.name.trim(),
        description: formData.description.trim() || undefined,
        quantity: formData.quantity,
        tags: formData.tags.trim() || undefined,
        images: imagesData
      });
    }
    closeModal();
  };

  const handleDelete = async (item: Item) => {
    if (confirm(`确定要删除物品"${item.name}"吗？`)) {
      await deleteItem(locationIdNum, item.id);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 pb-24">
      {/* Back navigation */}
      <BackButton />

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">物品管理</h1>
        <p className="text-slate-400">管理该位置的物品</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="glass-card p-4 flex items-center gap-4">
          <div className="icon-container">
            <span>📦</span>
          </div>
          <div>
            <div className="text-2xl font-bold gradient-text">{items?.length ?? 0}</div>
            <div className="text-slate-400 text-sm">种物品</div>
          </div>
        </div>
        <div className="glass-card p-4 flex items-center gap-4">
          <div className="icon-container">
            <span>📊</span>
          </div>
          <div>
            <div className="text-2xl font-bold gradient-text">
              {items?.reduce((sum, item) => sum + item.quantity, 0) ?? 0}
            </div>
            <div className="text-slate-400 text-sm">总数量</div>
          </div>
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

      {!loading && !error && !items?.length ? (
        <div className="empty-state glass-card">
          <div className="empty-state-icon">📦</div>
          <div className="text-lg mb-2">还没有物品</div>
          <div className="text-slate-500 text-sm">点击右下角按钮添加物品</div>
        </div>
      ) : !loading && !error && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items?.map((item, index) => (
            <div
              key={item.id}
              className="glass-card p-5 animate-fade-in flex items-center justify-between gap-2"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <Link to={`/items/${item.id}`} className="flex-1 min-w-0">
                <div className="flex items-center gap-4">
                  <div className="icon-container shrink-0">
                    <span>📦</span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-lg text-white truncate">
                      {item.name}
                    </h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="inline-flex items-center px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 text-xs font-medium">
                        ×{item.quantity}
                      </span>
                      {item.tags && (
                        <span className="text-slate-400 text-xs truncate">{item.tags}</span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={(e) => { e.preventDefault(); openModal(item); }}
                  className="p-2 rounded-lg text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button
                  onClick={(e) => { e.preventDefault(); handleDelete(item); }}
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
            className="glass-card p-6 w-full max-w-md animate-fade-in max-h-[90vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold mb-6 gradient-text">
              {editingItem ? '编辑物品' : '添加物品'}
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-slate-400 mb-2">物品名称</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="input-modern"
                  placeholder="例如：充电器、笔记本..."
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
              <div>
                <label className="block text-sm text-slate-400 mb-2">数量</label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setFormData({ ...formData, quantity: Math.max(1, formData.quantity - 1) })}
                    className="w-10 h-10 rounded-xl bg-slate-700/50 text-white hover:bg-slate-600/50 transition-colors"
                  >
                    -
                  </button>
                  <span className="text-xl font-bold w-12 text-center">{formData.quantity}</span>
                  <button
                    onClick={() => setFormData({ ...formData, quantity: formData.quantity + 1 })}
                    className="w-10 h-10 rounded-xl bg-slate-700/50 text-white hover:bg-slate-600/50 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">标签（可选，逗号分隔）</label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={e => setFormData({ ...formData, tags: e.target.value })}
                  className="input-modern"
                  placeholder="例如：电子,常用"
                />
              </div>
              {/* 图片上传 */}
              <div>
                <label className="block text-sm text-slate-400 mb-2">
                  图片（可选，最多5张）
                </label>
                <div className="grid grid-cols-5 gap-2 mb-2">
                  {imageList.map((img, index) => (
                    <div key={index} className="relative aspect-square">
                      <img
                        src={img.preview}
                        alt={`预览 ${index + 1}`}
                        className="w-full h-full object-cover rounded-lg"
                      />
                      <button
                        onClick={() => removeImage(index)}
                        className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center hover:bg-red-600"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                  {imageList.length < 5 && (
                    <label className="aspect-square border-2 border-dashed border-slate-600 rounded-lg flex items-center justify-center cursor-pointer hover:border-indigo-500 transition-colors">
                      <svg className="w-6 h-6 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleFileSelect}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={closeModal} className="bg-indigo-500/30 text-indigo-300 border border-indigo-500/50 flex-1 py-2 px-4 rounded-lg hover:bg-indigo-500/50 transition-colors font-medium">取消</button>
              <button onClick={handleSubmit} className="btn-primary flex-1">
                {editingItem ? '保存' : '添加'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LocationDetail;