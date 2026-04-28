import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useItems } from '../hooks/useItems';
import BackButton from '../components/BackButton';

function Search() {
  const [keyword, setKeyword] = useState('');
  const { searchResults, loading, error, searchItems } = useItems();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (keyword.trim()) {
      searchItems(keyword.trim());
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4">
      {/* Back navigation */}
      <BackButton />

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">搜索物品</h1>
        <p className="text-slate-400">快速找到你需要的物品</p>
      </div>

      {/* Search form */}
      <form onSubmit={handleSearch} className="mb-8">
        <div className="relative">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={keyword}
            onChange={e => setKeyword(e.target.value)}
            placeholder="输入物品名称或标签搜索..."
            className="input-modern pl-12 pr-4 py-4 text-lg"
            autoFocus
          />
          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 btn-primary py-2"
          >
            搜索
          </button>
        </div>
      </form>

      {/* Results */}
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

      {!loading && !error && !searchResults?.length && keyword && (
        <div className="empty-state glass-card">
          <div className="empty-state-icon">🔍</div>
          <div className="text-lg mb-2">未找到相关物品</div>
          <div className="text-slate-500 text-sm">尝试使用其他关键词搜索</div>
        </div>
      )}

      {!loading && !error && !searchResults?.length && !keyword && (
        <div className="empty-state glass-card">
          <div className="empty-state-icon">🔍</div>
          <div className="text-lg mb-2">输入关键词搜索物品</div>
          <div className="text-slate-500 text-sm">支持按名称或标签搜索</div>
        </div>
      )}

      {!loading && !error && searchResults?.length > 0 && (
        <>
          <div className="text-slate-400 text-sm mb-4">
            找到 {searchResults.length} 个结果
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {searchResults?.map((item, index) => (
              <Link
                key={item.id}
                to={`/items/${item.id}`}
                className="glass-card p-5 animate-fade-in group"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="icon-container shrink-0">
                    <span>📦</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg text-white group-hover:text-indigo-300 transition-colors truncate">
                      {item.name}
                    </h3>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="inline-flex items-center px-2 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 text-xs font-medium">
                        ×{item.quantity}
                      </span>
                      {item.tags && (
                        <span className="text-slate-400 text-xs truncate">{item.tags}</span>
                      )}
                    </div>
                    {item.description && (
                      <p className="text-slate-500 text-sm mt-2 line-clamp-1">{item.description}</p>
                    )}
                  </div>
                  <svg className="w-5 h-5 text-slate-500 group-hover:text-indigo-400 transition-colors shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Search;