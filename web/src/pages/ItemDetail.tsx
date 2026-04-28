import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useImages } from '../hooks/useImages';
import { itemApi } from '../services/api';
import BackButton from '../components/BackButton';
import type { Item } from '../types/index';

function ItemDetail() {
  const { itemId } = useParams<{ itemId: string }>();
  const itemIdNum = Number(itemId);
  const [item, setItem] = useState<Item | null>(null);
  const [loadingItem, setLoadingItem] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const { images, loading, loadImages, deleteImage } = useImages(itemIdNum);

  useEffect(() => {
    if (itemId) {
      setLoadingItem(true);
      itemApi.getById(itemIdNum)
        .then(res => setItem(res.data))
        .catch(console.error)
        .finally(() => setLoadingItem(false));
      loadImages(itemIdNum);
    }
  }, [itemId, itemIdNum, loadImages]);

  const handleDeleteImage = async (imageId: number) => {
    if (confirm('确定要删除这张图片吗？')) {
      await deleteImage(itemIdNum, imageId);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 pb-24">
      {/* Back navigation */}
      <BackButton />

      {/* Item info card */}
      <div className="glass-card p-6 mb-6 animate-fade-in">
        {loadingItem ? (
          <div className="flex justify-center items-center h-32">
            <div className="w-10 h-10 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
          </div>
        ) : (
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 border border-indigo-500/30 flex items-center justify-center text-4xl shrink-0">
              📦
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-white mb-4">{item?.name || '物品详情'}</h1>
              {item && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-slate-800/50 rounded-xl p-4">
                    <div className="text-slate-400 text-sm mb-1">数量</div>
                    <div className="text-xl font-bold gradient-text">{item.quantity}</div>
                  </div>
                  {item.description && (
                    <div className="bg-slate-800/50 rounded-xl p-4 sm:col-span-2">
                      <div className="text-slate-400 text-sm mb-1">描述</div>
                      <div className="text-white">{item.description}</div>
                    </div>
                  )}
                  {item.tags && (
                    <div className="bg-slate-800/50 rounded-xl p-4 sm:col-span-3">
                      <div className="text-slate-400 text-sm mb-2">标签</div>
                      <div className="flex flex-wrap gap-2">
                        {item.tags.split(',').map((tag, i) => (
                          <span key={i} className="px-3 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 text-sm">
                            {tag.trim()}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Images section */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">图片 ({images?.length ?? 0})</h2>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-48">
          <div className="w-10 h-10 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
        </div>
      ) : !images?.length ? (
        <div className="empty-state glass-card">
          <div className="empty-state-icon">📷</div>
          <div className="text-lg mb-2">暂无图片</div>
          <div className="text-slate-500 text-sm">编辑物品时可上传图片</div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {images?.map((image, index) => (
            <div
              key={image.id}
              className="glass-card aspect-square overflow-hidden group animate-fade-in relative"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <img
                src={`data:image/jpeg;base64,${image.base64_data}`}
                alt={image.file_name || `图片 ${index + 1}`}
                className="w-full h-full object-cover cursor-pointer transition-transform group-hover:scale-105"
                onClick={() => setSelectedImage(`data:image/jpeg;base64,${image.base64_data}`)}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <button
                onClick={() => handleDeleteImage(image.id)}
                className="absolute top-2 right-2 w-8 h-8 rounded-lg bg-red-500/80 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center hover:bg-red-500"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Image lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors flex items-center justify-center"
            onClick={() => setSelectedImage(null)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <img
            src={selectedImage}
            alt="Full size"
            className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
            onClick={e => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

export default ItemDetail;