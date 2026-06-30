import { useNavigate } from 'react-router-dom';
import { AlertTriangle, RotateCcw, Package, TrendingUp, CheckCircle } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Header } from '../components/Header';
import { StatusBadge } from '../components/StatusBadge';
import { cn } from '../lib/utils';

export function AdminPanel() {
  const navigate = useNavigate();
  const currentRole = useStore((s) => s.currentRole);
  const items = useStore((s) => s.items);
  const intents = useStore((s) => s.intents);
  const restoreItem = useStore((s) => s.restoreItem);

  const violationItems = items.filter((i) => i.status === 'violation');
  const pendingCount = violationItems.length;

  if (currentRole !== 'operator') {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header showBack />
        <main className="max-w-7xl mx-auto px-4 py-20 text-center">
          <AlertTriangle className="w-16 h-16 mx-auto mb-4 text-amber-500" />
          <h2 className="text-xl font-semibold text-slate-900 mb-2">无权限访问</h2>
          <p className="text-slate-500 mb-6">请切换到平台运营角色后再访问此页面</p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-2.5 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition-colors"
          >
            返回首页
          </button>
        </main>
      </div>
    );
  }

  const stats = [
    {
      label: '待处理违规',
      value: pendingCount,
      icon: AlertTriangle,
      color: 'bg-red-50 text-red-600',
      iconBg: 'bg-red-100',
    },
    {
      label: '在售货品',
      value: items.filter((i) => i.status === 'active').length,
      icon: Package,
      color: 'bg-emerald-50 text-emerald-600',
      iconBg: 'bg-emerald-100',
    },
    {
      label: '已下架',
      value: items.filter((i) => i.status === 'offline').length,
      icon: Package,
      color: 'bg-slate-50 text-slate-600',
      iconBg: 'bg-slate-100',
    },
    {
      label: '置换意向总数',
      value: intents.length,
      icon: TrendingUp,
      color: 'bg-blue-50 text-blue-600',
      iconBg: 'bg-blue-100',
    },
  ];

  const handleRestore = async (itemId: string) => {
    await restoreItem(itemId);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header showBack />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900 mb-2">运营管理面板</h1>
          <p className="text-slate-500">查看平台数据，处理违规内容</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map(({ label, value, icon: Icon, color, iconBg }) => (
            <div
              key={label}
              className="bg-white rounded-xl p-5 shadow-sm border border-slate-100"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={cn('p-2.5 rounded-lg', iconBg)}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="text-3xl font-bold text-slate-900 mb-1">{value}</div>
              <div className={cn('text-sm font-medium', color)}>{label}</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-5 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              <h2 className="text-lg font-semibold text-slate-900">违规货品列表</h2>
            </div>
          </div>
          <div className="divide-y divide-slate-100">
            {violationItems.length === 0 ? (
              <div className="p-16 text-center">
                <CheckCircle className="w-16 h-16 mx-auto mb-4 text-emerald-300" />
                <h3 className="text-lg font-medium text-slate-900 mb-2">暂无违规货品</h3>
                <p className="text-slate-500">平台内所有货品均合规展示</p>
              </div>
            ) : (
              violationItems.map((item) => (
                <div
                  key={item.id}
                  className="p-5 flex items-center gap-4 hover:bg-slate-50 transition-colors"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-16 h-16 rounded-lg object-cover bg-slate-100 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium text-slate-900 truncate">{item.title}</h3>
                      <StatusBadge status={item.status} />
                    </div>
                    <p className="text-sm text-red-600 mb-1">
                      违规原因：{item.violationReason}
                    </p>
                    <p className="text-xs text-slate-400">
                      发布时间：{item.createdAt}
                    </p>
                  </div>
                  <div className="flex flex-col gap-2 flex-shrink-0">
                    <button
                      onClick={() => handleRestore(item.id)}
                      className="flex items-center gap-1.5 px-4 py-2 bg-emerald-500 text-white text-sm rounded-lg font-medium hover:bg-emerald-600 transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                      恢复展示
                    </button>
                    <button
                      onClick={() => navigate(`/item/${item.id}`)}
                      className="px-4 py-2 bg-slate-100 text-slate-700 text-sm rounded-lg font-medium hover:bg-slate-200 transition-colors"
                    >
                      查看详情
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
