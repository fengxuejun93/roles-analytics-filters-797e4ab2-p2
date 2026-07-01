import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Tag,
  Heart,
  Edit3,
  Trash2,
  UploadCloud,
  AlertTriangle,
  RotateCcw,
  Send,
  X,
  MessageSquare,
  CheckCircle,
  User,
  Eye,
  FolderOpen,
  Ban,
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { Header } from '../components/Header';
import { StatusBadge } from '../components/StatusBadge';
import { getPublisherName } from '../data/mockData';
import { cn } from '../lib/utils';

export function ItemDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const items = useStore((s) => s.items);
  const favorites = useStore((s) => s.favorites);
  const intents = useStore((s) => s.intents);
  const currentRole = useStore((s) => s.currentRole);
  const currentUserId = useStore((s) => s.currentUserId);
  const toggleFavorite = useStore((s) => s.toggleFavorite);
  const createIntent = useStore((s) => s.createIntent);
  const cancelIntent = useStore((s) => s.cancelIntent);
  const updateItem = useStore((s) => s.updateItem);
  const setItemStatus = useStore((s) => s.setItemStatus);
  const markViolation = useStore((s) => s.markViolation);
  const restoreItem = useStore((s) => s.restoreItem);

  const item = items.find((i) => i.id === id);
  const isFavorite = favorites.some((f) => f.itemId === id && f.userId === currentUserId);
  const hasPendingIntent = intents.some(
    (i) => i.itemId === id && i.buyerId === currentUserId && i.status === 'pending',
  );

  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: '',
    description: '',
    city: '',
    condition: '',
    expectedCategory: '',
  });
  const [showIntentModal, setShowIntentModal] = useState(false);
  const [intentMessage, setIntentMessage] = useState('');
  const [showIntentsList, setShowIntentsList] = useState(false);
  const [showViolationModal, setShowViolationModal] = useState(false);
  const [violationReason, setViolationReason] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!item) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header showBack />
        <main className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h2 className="text-xl font-semibold text-slate-900 mb-2">货品不存在</h2>
          <p className="text-slate-500">该货品可能已被删除或链接无效</p>
        </main>
      </div>
    );
  }

  const isOwner = item.publisherId === currentUserId;
  const isDisabled = item.status !== 'active';

  const getMyPublishedItems = () => items.filter((i) => i.publisherId === currentUserId);
  const getReceivedIntents = () => {
    const myItemIds = getMyPublishedItems().map((i) => i.id);
    return intents.filter((i) => myItemIds.includes(i.itemId));
  };
  const receivedIntents = getReceivedIntents();
  const itemIntents = receivedIntents.filter((i) => i.itemId === item.id);

  const itemFavoriteCount = favorites.filter((f) => f.itemId === item.id).length;
  const itemIntentCount = intents.filter((i) => i.itemId === item.id && i.status !== 'cancelled').length;
  const itemViewCount = 42 + parseInt(item.id.replace(/\D/g, ''), 10) * 7;

  const myIntentForThisItem = intents.find(
    (i) => i.itemId === item.id && i.buyerId === currentUserId && i.status === 'pending',
  );

  const publisherName = getPublisherName(item.publisherId);

  const handleStartEdit = () => {
    setEditData({
      title: item.title,
      description: item.description,
      city: item.city || '',
      condition: item.condition || '',
      expectedCategory: item.expectedCategory || '',
    });
    setIsEditing(true);
  };

  const handleSave = async () => {
    if (!id) return;
    setIsLoading(true);
    const success = await updateItem(id, editData);
    setIsLoading(false);
    if (success) {
      setIsEditing(false);
    }
  };

  const handleToggleStatus = async () => {
    if (!id) return;
    setIsLoading(true);
    await setItemStatus(id, item.status === 'active' ? 'offline' : 'active');
    setIsLoading(false);
  };

  const handleSendIntent = async () => {
    if (!id || !intentMessage.trim()) return;
    setIsLoading(true);
    const success = await createIntent(id, intentMessage.trim());
    setIsLoading(false);
    if (success) {
      setShowIntentModal(false);
      setIntentMessage('');
    }
  };

  const handleCancelIntent = async () => {
    if (!myIntentForThisItem) return;
    setIsLoading(true);
    await cancelIntent(myIntentForThisItem.id);
    setIsLoading(false);
  };

  const handleMarkViolation = async () => {
    if (!id || !violationReason.trim()) return;
    setIsLoading(true);
    const success = await markViolation(id, violationReason.trim());
    setIsLoading(false);
    if (success) {
      setShowViolationModal(false);
      setViolationReason('');
    }
  };

  const handleRestore = async () => {
    if (!id) return;
    setIsLoading(true);
    await restoreItem(id);
    setIsLoading(false);
  };

  const fieldPlaceholder = (value: string | undefined) =>
    value && value.trim() ? value : <span className="text-slate-400">未填写</span>;

  return (
    <div className="min-h-screen bg-slate-50">
      <Header showBack />
      <main className="max-w-5xl mx-auto px-4 py-8">
        {item.status === 'offline' && (
          <div className="mb-6 p-4 bg-slate-100 rounded-xl border border-slate-200 flex items-start gap-3">
            <Ban className="w-5 h-5 text-slate-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-slate-800 font-medium">该货品已下架</p>
              <p className="text-slate-600 text-sm mt-0.5">
                {isOwner
                  ? '您已将此货品下架，可点击下方「重新上架」恢复展示。下架期间其他用户无法发起置换意向。'
                  : '发布者已将此货品下架，暂时无法发起置换意向。'}
              </p>
            </div>
          </div>
        )}
        {item.status === 'violation' && (
          <div className="mb-6 p-4 bg-red-50 rounded-xl border border-red-200 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-red-800 font-medium">该货品因违规已被限制展示</p>
              {item.violationReason && (
                <p className="text-red-600 text-sm mt-1">违规原因：{item.violationReason}</p>
              )}
              <p className="text-red-700 text-sm mt-1">
                {isOwner
                  ? '请联系平台运营进行申诉。违规期间无法发起置换意向。'
                  : currentRole === 'operator'
                  ? '您可以在下方操作区恢复该货品的展示。'
                  : '该货品因违规无法发起置换意向。'}
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100">
            <div className="relative aspect-square bg-slate-100">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4">
                <StatusBadge status={item.status} />
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              {isEditing ? (
                <input
                  type="text"
                  value={editData.title}
                  onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                  className="w-full text-2xl font-bold text-slate-900 border-b border-slate-200 pb-2 focus:outline-none focus:border-orange-500"
                />
              ) : (
                <h1 className="text-2xl font-bold text-slate-900 mb-3">{item.title}</h1>
              )}

              <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm mb-4">
                <div className="flex items-center gap-2">
                  <FolderOpen className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-500">品类：</span>
                  <span className="font-medium text-slate-800">{item.category}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-500">城市：</span>
                  {fieldPlaceholder(item.city)}
                </div>
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-500">成色：</span>
                  {fieldPlaceholder(item.condition)}
                </div>
                <div className="flex items-center gap-2">
                  <Send className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-500">期望置换：</span>
                  {fieldPlaceholder(item.expectedCategory)}
                </div>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-500">发布者：</span>
                  <span className="font-medium text-slate-800">{publisherName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 text-xs">📅</span>
                  <span className="text-slate-500">发布时间：</span>
                  <span className="font-medium text-slate-800">{item.createdAt}</span>
                </div>
              </div>

              <div className="flex items-center gap-5 text-sm text-slate-500 pb-3 border-b border-slate-100">
                <span className="inline-flex items-center gap-1">
                  <Heart className="w-4 h-4 text-red-400" />
                  {itemFavoriteCount} 收藏
                </span>
                <span className="inline-flex items-center gap-1">
                  <Eye className="w-4 h-4 text-slate-400" />
                  {itemViewCount} 浏览
                </span>
                <span className="inline-flex items-center gap-1">
                  <MessageSquare className="w-4 h-4 text-blue-400" />
                  {itemIntentCount} 意向
                </span>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-2">货品描述</h3>
              {isEditing ? (
                <textarea
                  value={editData.description}
                  onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                  rows={4}
                  className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 resize-none"
                />
              ) : (
                <p className="text-slate-600 leading-relaxed">{item.description}</p>
              )}
            </div>

            {isEditing && (
              <div className="space-y-4 p-4 bg-slate-50 rounded-xl">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">所在城市</label>
                  <input
                    type="text"
                    value={editData.city}
                    onChange={(e) => setEditData({ ...editData, city: e.target.value })}
                    placeholder="请输入所在城市"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">成色</label>
                  <input
                    type="text"
                    value={editData.condition}
                    onChange={(e) => setEditData({ ...editData, condition: e.target.value })}
                    placeholder="如：9成新"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">期望置换品类</label>
                  <input
                    type="text"
                    value={editData.expectedCategory}
                    onChange={(e) => setEditData({ ...editData, expectedCategory: e.target.value })}
                    placeholder="如：数码产品"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                  />
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-slate-100">
              {currentRole === 'publisher' && isOwner && (
                <div className="space-y-3">
                  {isEditing ? (
                    <div className="flex gap-3">
                      <button
                        onClick={handleSave}
                        disabled={isLoading}
                        className="flex-1 px-4 py-3 bg-orange-500 text-white rounded-xl font-medium hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isLoading ? '保存中...' : '保存修改'}
                      </button>
                      <button
                        onClick={() => setIsEditing(false)}
                        disabled={isLoading}
                        className="px-6 py-3 bg-slate-100 text-slate-700 rounded-xl font-medium hover:bg-slate-200 transition-colors disabled:opacity-50"
                      >
                        取消
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={handleStartEdit}
                        className="flex items-center gap-2 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl font-medium hover:bg-slate-200 transition-colors"
                      >
                        <Edit3 className="w-4 h-4" />
                        编辑货品
                      </button>
                      <button
                        onClick={handleToggleStatus}
                        disabled={isLoading || item.status === 'violation'}
                        className={cn(
                          'flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
                          item.status === 'active'
                            ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                            : 'bg-emerald-500 text-white hover:bg-emerald-600',
                        )}
                      >
                        {item.status === 'active' ? (
                          <>
                            <Trash2 className="w-4 h-4" />
                            下架货品
                          </>
                        ) : (
                          <>
                            <UploadCloud className="w-4 h-4" />
                            重新上架
                          </>
                        )}
                      </button>
                      <button
                        onClick={() => setShowIntentsList(true)}
                        className="flex items-center gap-2 px-4 py-2.5 bg-orange-500 text-white rounded-xl font-medium hover:bg-orange-600 transition-colors"
                      >
                        <MessageSquare className="w-4 h-4" />
                        查看意向 ({itemIntents.length})
                      </button>
                    </div>
                  )}
                </div>
              )}

              {currentRole === 'buyer' && !isOwner && (
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => toggleFavorite(item.id)}
                      className={cn(
                        'flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-all',
                        isFavorite
                          ? 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200',
                      )}
                    >
                      <Heart className={cn('w-4 h-4', isFavorite && 'fill-current')} />
                      {isFavorite ? '已收藏' : '收藏'}
                    </button>
                    {hasPendingIntent && myIntentForThisItem ? (
                      <>
                        <div className="flex items-center gap-2 px-4 py-2.5 bg-emerald-50 text-emerald-700 rounded-xl font-medium">
                          <CheckCircle className="w-4 h-4" />
                          已发起意向
                        </div>
                        <button
                          onClick={handleCancelIntent}
                          disabled={isLoading}
                          className="flex items-center gap-2 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl font-medium hover:bg-slate-200 transition-colors disabled:opacity-50"
                        >
                          <X className="w-4 h-4" />
                          取消意向
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => {
                          if (isDisabled) return;
                          setShowIntentModal(true);
                        }}
                        disabled={isDisabled}
                        className={cn(
                          'flex items-center gap-2 px-6 py-2.5 rounded-xl font-medium transition-colors',
                          isDisabled
                            ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                            : 'bg-orange-500 text-white hover:bg-orange-600',
                        )}
                      >
                        <Send className="w-4 h-4" />
                        发起置换意向
                      </button>
                    )}
                  </div>
                  {isDisabled && (
                    <div className={cn(
                      'p-3 rounded-lg text-sm flex items-center gap-2',
                      item.status === 'offline'
                        ? 'bg-slate-50 text-slate-600 border border-slate-200'
                        : 'bg-red-50 text-red-700 border border-red-200',
                    )}>
                      <Ban className="w-4 h-4 flex-shrink-0" />
                      {item.status === 'offline'
                        ? '该货品已下架，无法发起置换意向。请等待发布者重新上架。'
                        : `该货品因违规被限制展示，无法发起置换意向。${item.violationReason ? '原因：' + item.violationReason : ''}`}
                    </div>
                  )}
                </div>
              )}

              {currentRole === 'operator' && (
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-3">
                    {item.status === 'violation' ? (
                      <button
                        onClick={handleRestore}
                        disabled={isLoading}
                        className="flex items-center gap-2 px-4 py-2.5 bg-emerald-500 text-white rounded-xl font-medium hover:bg-emerald-600 transition-colors disabled:opacity-50"
                      >
                        <RotateCcw className="w-4 h-4" />
                        恢复展示
                      </button>
                    ) : (
                      <button
                        onClick={() => setShowViolationModal(true)}
                        disabled={isLoading}
                        className="flex items-center gap-2 px-4 py-2.5 bg-red-500 text-white rounded-xl font-medium hover:bg-red-600 transition-colors disabled:opacity-50"
                      >
                        <AlertTriangle className="w-4 h-4" />
                        标记违规
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {showIntentModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 animate-[slideIn_0.2s_ease-out]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-slate-900">发起置换意向</h3>
              <button
                onClick={() => setShowIntentModal(false)}
                className="p-1 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <p className="text-sm text-slate-500 mb-4">
              请描述您想要置换的物品或其他条件，发布者会收到您的意向。
            </p>
            <textarea
              value={intentMessage}
              onChange={(e) => setIntentMessage(e.target.value)}
              placeholder="例如：我有一台iPad Air 5想置换，可以补差价..."
              rows={4}
              className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 resize-none mb-4"
            />
            <div className="flex gap-3">
              <button
                onClick={handleSendIntent}
                disabled={!intentMessage.trim() || isLoading}
                className="flex-1 px-4 py-2.5 bg-orange-500 text-white rounded-xl font-medium hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? '发送中...' : '发送意向'}
              </button>
              <button
                onClick={() => setShowIntentModal(false)}
                className="px-6 py-2.5 bg-slate-100 text-slate-700 rounded-xl font-medium hover:bg-slate-200 transition-colors"
              >
                取消
              </button>
            </div>
          </div>
        </div>
      )}

      {showIntentsList && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[80vh] overflow-hidden animate-[slideIn_0.2s_ease-out]">
            <div className="flex items-center justify-between p-4 border-b border-slate-100">
              <h3 className="text-lg font-semibold text-slate-900">
                收到的置换意向 ({itemIntents.length})
              </h3>
              <button
                onClick={() => setShowIntentsList(false)}
                className="p-1 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <div className="p-4 overflow-y-auto max-h-[60vh]">
              {itemIntents.length === 0 ? (
                <div className="text-center py-10 text-slate-500">
                  <MessageSquare className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                  <p>暂无收到的置换意向</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {itemIntents.map((intent) => (
                    <div
                      key={intent.id}
                      className="p-4 bg-slate-50 rounded-xl border border-slate-100"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-slate-900">
                          意向编号：{intent.id.slice(-8)}
                        </span>
                        <span
                          className={cn(
                            'px-2 py-0.5 rounded-full text-xs font-medium',
                            intent.status === 'pending'
                              ? 'bg-orange-100 text-orange-700'
                              : intent.status === 'cancelled'
                              ? 'bg-slate-100 text-slate-500'
                              : 'bg-emerald-100 text-emerald-700',
                          )}
                        >
                          {intent.status === 'pending'
                            ? '待处理'
                            : intent.status === 'cancelled'
                            ? '已取消'
                            : '已接受'}
                        </span>
                      </div>
                      <p className="text-slate-600 text-sm mb-2">{intent.message}</p>
                      <p className="text-xs text-slate-400">{intent.createdAt}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {showViolationModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 animate-[slideIn_0.2s_ease-out]">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              <h3 className="text-lg font-semibold text-slate-900">标记违规</h3>
            </div>
            <p className="text-sm text-slate-500 mb-4">
              请填写违规原因，该货品将被限制展示。
            </p>
            <textarea
              value={violationReason}
              onChange={(e) => setViolationReason(e.target.value)}
              placeholder="例如：价格虚高、疑似诈骗、违规内容等..."
              rows={3}
              className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 resize-none mb-4"
            />
            <div className="flex gap-3">
              <button
                onClick={handleMarkViolation}
                disabled={!violationReason.trim() || isLoading}
                className="flex-1 px-4 py-2.5 bg-red-500 text-white rounded-xl font-medium hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? '处理中...' : '确认标记'}
              </button>
              <button
                onClick={() => setShowViolationModal(false)}
                className="px-6 py-2.5 bg-slate-100 text-slate-700 rounded-xl font-medium hover:bg-slate-200 transition-colors"
              >
                取消
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
