import type { ItemStatus } from '../types';
import { cn } from '../lib/utils';

const statusConfig: Record<ItemStatus, { label: string; className: string }> = {
  active: { label: '在售', className: 'bg-emerald-100 text-emerald-700' },
  offline: { label: '已下架', className: 'bg-slate-100 text-slate-600' },
  violation: { label: '违规', className: 'bg-red-100 text-red-700' },
};

interface StatusBadgeProps {
  status: ItemStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium',
        config.className,
      )}
    >
      {config.label}
    </span>
  );
}
