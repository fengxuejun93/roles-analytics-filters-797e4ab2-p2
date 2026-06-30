import { User, ShoppingBag, Shield } from 'lucide-react';
import { useStore } from '../store/useStore';
import type { Role } from '../types';
import { cn } from '../lib/utils';

const roles: { value: Role; label: string; icon: typeof User }[] = [
  { value: 'publisher', label: '普通发布者', icon: ShoppingBag },
  { value: 'buyer', label: '意向买家', icon: User },
  { value: 'operator', label: '平台运营', icon: Shield },
];

export function RoleSwitcher() {
  const currentRole = useStore((s) => s.currentRole);
  const setCurrentRole = useStore((s) => s.setCurrentRole);
  const currentUser = useStore((s) => s.getCurrentUser());
  const simulateFailure = useStore((s) => s.simulateFailure);
  const toggleSimulateFailure = useStore((s) => s.toggleSimulateFailure);

  return (
    <div className="flex items-center gap-6">
      <div className="flex items-center gap-2">
        <span className="text-sm text-slate-500">当前角色：</span>
        <div className="flex bg-slate-100 rounded-lg p-1">
          {roles.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              onClick={() => setCurrentRole(value)}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200',
                currentRole === value
                  ? 'bg-white text-orange-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900',
              )}
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm text-slate-600">
          用户：<span className="font-medium text-slate-900">{currentUser?.name}</span>
        </span>
        <button
          onClick={toggleSimulateFailure}
          className={cn(
            'px-3 py-1 rounded text-xs font-medium transition-all',
            simulateFailure
              ? 'bg-red-100 text-red-700'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200',
          )}
          title="开启后所有操作将模拟失败，用于测试失败状态提示"
        >
          {simulateFailure ? '失败模式：开' : '失败模式：关'}
        </button>
      </div>
    </div>
  );
}
