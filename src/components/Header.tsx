import { Link, useNavigate } from 'react-router-dom';
import { RefreshCw, BarChart3, ArrowLeft } from 'lucide-react';
import { RoleSwitcher } from './RoleSwitcher';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';

interface HeaderProps {
  showBack?: boolean;
}

export function Header({ showBack }: HeaderProps) {
  const navigate = useNavigate();
  const items = useStore((s) => s.items);
  const currentRole = useStore((s) => s.currentRole);
  const pendingCount = items.filter((i) => i.status === 'violation').length;

  return (
    <header className="bg-white border-b border-slate-100 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {showBack && (
              <button
                onClick={() => navigate(-1)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-slate-600" />
              </button>
            )}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center">
                <RefreshCw className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-slate-900">换换</h1>
                <p className="text-xs text-slate-500 -mt-0.5">二手置换平台</p>
              </div>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <RoleSwitcher />
            {currentRole === 'operator' && (
              <Link
                to="/admin"
                className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all',
                  location.pathname === '/admin'
                    ? 'bg-orange-100 text-orange-700'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200',
                )}
              >
                <BarChart3 className="w-4 h-4" />
                <span className="hidden sm:inline">运营面板</span>
                {pendingCount > 0 && (
                  <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                    {pendingCount}
                  </span>
                )}
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
