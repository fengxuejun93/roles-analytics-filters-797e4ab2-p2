import { Package } from 'lucide-react';
import { useStore } from '../store/useStore';

export function EmptyState() {
  const resetFilters = useStore((s) => s.resetFilters);

  return (
    <div className="flex flex-col items-center justify-center py-20 px-4">
      <div className="w-24 h-24 bg-orange-50 rounded-full flex items-center justify-center mb-6">
        <Package className="w-12 h-12 text-orange-300" />
      </div>
      <h3 className="text-xl font-semibold text-slate-900 mb-2">没有找到匹配的货品</h3>
      <p className="text-slate-500 mb-6 text-center max-w-md">
        当前筛选条件下没有符合的货品，试试调整筛选条件或清除筛选后再查看吧。
      </p>
      <button
        onClick={resetFilters}
        className="px-6 py-2.5 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition-colors shadow-sm"
      >
        重置筛选条件
      </button>
    </div>
  );
}
