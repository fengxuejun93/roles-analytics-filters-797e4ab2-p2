import { useStore } from '../store/useStore';
import { Header } from '../components/Header';
import { FilterBar } from '../components/FilterBar';
import { ItemCard } from '../components/ItemCard';
import { EmptyState } from '../components/EmptyState';
import { Package } from 'lucide-react';

export function Home() {
  const currentRole = useStore((s) => s.currentRole);
  const items = useStore((s) => s.items);
  const filters = useStore((s) => s.filters);
  const currentUserId = useStore((s) => s.currentUserId);

  const getFilteredItems = () => {
    return items.filter((item) => {
      if (filters.city !== '全部' && item.city !== filters.city) return false;
      if (filters.category !== '全部' && item.category !== filters.category) return false;
      if (filters.condition !== '全部' && item.condition !== filters.condition) return false;
      return true;
    });
  };

  const getMyPublishedItems = () => {
    return items.filter((i) => i.publisherId === currentUserId);
  };

  const displayItems = currentRole === 'publisher' ? getMyPublishedItems() : getFilteredItems();

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-6">
        {currentRole === 'publisher' && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Package className="w-5 h-5 text-orange-500" />
              <h2 className="text-lg font-semibold text-slate-900">我发布的货品</h2>
              <span className="px-2 py-0.5 bg-orange-100 text-orange-700 text-sm rounded-full">
                {displayItems.length} 件
              </span>
            </div>
            <p className="text-sm text-slate-500 mb-4">
              作为发布者，您可以管理自己的货品，编辑信息、上下架，并查看收到的置换意向。
            </p>
          </div>
        )}

        {currentRole !== 'publisher' && <FilterBar />}

        {displayItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayItems.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <EmptyState />
        )}
      </main>
    </div>
  );
}
