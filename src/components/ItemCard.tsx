import { MapPin, Tag, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Item } from '../types';
import { StatusBadge } from './StatusBadge';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';

interface ItemCardProps {
  item: Item;
}

export function ItemCard({ item }: ItemCardProps) {
  const navigate = useNavigate();
  const favorites = useStore((s) => s.favorites);
  const currentUserId = useStore((s) => s.currentUserId);
  const toggleFavorite = useStore((s) => s.toggleFavorite);
  const currentRole = useStore((s) => s.currentRole);
  const isFavorite = favorites.some((f) => f.itemId === item.id && f.userId === currentUserId);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentRole === 'buyer') {
      toggleFavorite(item.id);
    }
  };

  return (
    <div
      onClick={() => navigate(`/item/${item.id}`)}
      className={cn(
        'bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group',
        item.status !== 'active' && 'opacity-70',
      )}
    >
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        <img
          src={item.imageUrl}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <StatusBadge status={item.status} />
        </div>
        {currentRole === 'buyer' && (
          <button
            onClick={handleFavoriteClick}
            className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-sm transition-all hover:scale-110"
          >
            <Heart
              className={cn(
                'w-5 h-5 transition-colors',
                isFavorite ? 'fill-red-500 text-red-500' : 'text-slate-400',
              )}
            />
          </button>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-slate-900 mb-2 line-clamp-2 h-12">
          {item.title}
        </h3>
        <div className="flex flex-wrap gap-2 text-xs mb-3">
          {item.city ? (
            <span className="inline-flex items-center gap-1 text-slate-500">
              <MapPin className="w-3 h-3" />
              {item.city}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-slate-400">
              <MapPin className="w-3 h-3" />
              未填写
            </span>
          )}
          {item.condition ? (
            <span className="inline-flex items-center gap-1 text-slate-500">
              <Tag className="w-3 h-3" />
              {item.condition}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-slate-400">
              <Tag className="w-3 h-3" />
              未填写
            </span>
          )}
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-500">期望：</span>
          <span className={cn('font-medium', item.expectedCategory ? 'text-orange-600' : 'text-slate-400')}>
            {item.expectedCategory || '未填写'}
          </span>
        </div>
      </div>
    </div>
  );
}
