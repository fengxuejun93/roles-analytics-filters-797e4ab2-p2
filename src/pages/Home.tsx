import { useStore } from '../store/useStore';
import { Header } from '../components/Header';
import { FilterBar } from '../components/FilterBar';
import { ItemCard } from '../components/ItemCard';
import { EmptyState } from '../components/EmptyState';
import { Package, TrendingUp, AlertTriangle, Heart } from 'lucide-react';
import { conditionMatchMap } from '../data/mockData';

export function Home() {
  const currentRole = useStore((s) => s.currentRole);
  const items = useStore((s) => s.items);
  const filters = useStore((s) => s.filters);
  const currentUserId = useStore((s) => s.currentUserId);
  const favorites = useStore((s) => s.favorites);
  const intents = useStore((s) => s.intents);

  const matchCondition = (itemCondition: string | undefined, filterCondition: string): boolean => {
    if (filterCondition === '全部') return true;
    if (!itemCondition) return false;
    const allowed = conditionMatchMap[filterCondition];
    return allowed ? allowed.includes(itemCondition) : itemCondition === filterCondition;
  };

  const getFilteredItems = () => {
    return items.filter((item) => {
      if (filters.city !== '全部' && item.city !== filters.city) return false;
      if (filters.category !== '全部' && item.category !== filters.category) return false;
      if (!matchCondition(item.condition, filters.condition)) return false;
      return true;
    });
  };

  const getMyPublishedItems = () => {
    return items.filter((i) => i.publisherId === currentUserId);
  };

  const displayItems = currentRole === 'publisher' ? getMyPublishedItems() : getFilteredItems();

  const activeCount = items.filter((i) => i.status === 'active').length;
  const offlineCount = items.filter((i) => i.status === 'offline').length;
  const violationCount = items.filter((i) => i.status === 'violation').length;
  const myFavoriteCount = favorites.filter((f) => f.userId === currentUserId).length;
  const myIntentCount = intents.filter((i) => i.buyerId === currentUserId && i.status === 'pending').length;

  const stats = currentRole === 'buyer'
    ? [
        { label: '在售货品', value: activeCount, icon: Package, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        { label: '我的收藏', value: myFavoriteCount, icon: Heart, color: 'text-red-500', bg: 'bg-red-50' },
        { label: '待回复意向', value: myIntentCount, icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50' },
        { label: '违规货品', value: violationCount, icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50' },
      ]
    : currentRole === 'publisher'
    ? [
        { label: '我发布的', value: getMyPublishedItems().length, icon: Package, color: 'text-orange-600', bg: 'bg-orange-50' },
        { label: '在售中', value: getMyPublishedItems().filter((i) => i.status === 'active').length, icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        { label: '已下架', value: getMyPublishedItems().filter((i) => i.status === 'offline').length, icon: Package, color: 'text-slate-600', bg: 'bg-slate-50' },
        { label: '收到的意向', value: intents.filter((i) => getMyPublishedItems().map(p => p.id).includes(i.itemId) && i.status === 'pending').length, icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50' },
      ]
    : [
        { label: '全部货品', value: items.length, icon: Package, color: 'text-slate-700', bg: 'bg-slate-50' },
        { label: '在售', value: activeCount, icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        { label: '已下架', value: offlineCount, icon: Package, color: 'text-slate-600', bg: 'bg-slate-50' },
        { label: '待处理违规', value: violationCount, icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50' },
      ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stats.map(({ label, value, icon: Icon, color, bg }) => (
            <div key={label} className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 flex items-center gap-3">
              <div className={`${bg} p-2.5 rounded-lg`}>
                <Icon className={`w-5 h-5 ${color}`} />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">{value}</div>
                <div className="text-xs text-slate-500">{label}</div>
              </div>
            </div>
          ))}
        </div>

        {currentRole === 'publisher' && (
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <Package className="w-5 h-5 text-orange-500" />
              <h2 className="text-lg font-semibold text-slate-900">我发布的货品</h2>
              <span className="px-2 py-0.5 bg-orange-100 text-orange-700 text-sm rounded-full">
                {displayItems.length} 件
              </span>
            </div>
            <p className="text-sm text-slate-500">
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
