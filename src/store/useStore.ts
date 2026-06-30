import { create } from 'zustand';
import type { Role, Item, ExchangeIntent, Favorite, Filters, Toast, ItemStatus } from '../types';
import { mockItems, mockIntents, mockFavorites, mockUsers } from '../data/mockData';

interface StoreState {
  currentRole: Role;
  currentUserId: string;
  items: Item[];
  intents: ExchangeIntent[];
  favorites: Favorite[];
  filters: Filters;
  toasts: Toast[];
  simulateFailure: boolean;

  setCurrentRole: (role: Role) => void;
  setFilters: (filters: Partial<Filters>) => void;
  resetFilters: () => void;

  isFavorite: (itemId: string) => boolean;
  toggleFavorite: (itemId: string) => Promise<boolean>;

  createIntent: (itemId: string, message: string) => Promise<boolean>;
  cancelIntent: (intentId: string) => Promise<boolean>;
  hasPendingIntent: (itemId: string) => boolean;

  updateItem: (itemId: string, data: Partial<Item>) => Promise<boolean>;
  setItemStatus: (itemId: string, status: ItemStatus, violationReason?: string) => Promise<boolean>;

  markViolation: (itemId: string, reason: string) => Promise<boolean>;
  restoreItem: (itemId: string) => Promise<boolean>;

  showToast: (type: Toast['type'], message: string) => void;
  removeToast: (id: string) => void;

  toggleSimulateFailure: () => void;

  getFilteredItems: () => Item[];
  getMyPublishedItems: () => Item[];
  getReceivedIntents: () => ExchangeIntent[];
  getViolationItems: () => Item[];
  getPendingCount: () => number;
  getItemById: (id: string) => Item | undefined;
  getCurrentUser: () => typeof mockUsers[0] | undefined;
}

const generateId = () => `id-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const useStore = create<StoreState>((set, get) => ({
  currentRole: 'buyer',
  currentUserId: 'user-buyer',
  items: mockItems,
  intents: mockIntents,
  favorites: mockFavorites,
  filters: { city: '全部', category: '全部', condition: '全部' },
  toasts: [],
  simulateFailure: false,

  setCurrentRole: (role) => {
    const userMap: Record<Role, string> = {
      publisher: 'user-publisher',
      buyer: 'user-buyer',
      operator: 'user-operator',
    };
    set({ currentRole: role, currentUserId: userMap[role] });
    get().showToast('info', `已切换到${role === 'publisher' ? '普通发布者' : role === 'buyer' ? '意向买家' : '平台运营'}角色`);
  },

  setFilters: (filters) => {
    set((state) => ({ filters: { ...state.filters, ...filters } }));
  },

  resetFilters: () => {
    set({ filters: { city: '全部', category: '全部', condition: '全部' } });
  },

  isFavorite: (itemId) => {
    const { favorites, currentUserId } = get();
    return favorites.some((f) => f.itemId === itemId && f.userId === currentUserId);
  },

  toggleFavorite: async (itemId) => {
    await delay(300);
    if (get().simulateFailure) {
      get().showToast('error', '收藏失败，请重试');
      return false;
    }
    const { favorites, currentUserId, isFavorite } = get();
    if (isFavorite(itemId)) {
      set({
        favorites: favorites.filter((f) => !(f.itemId === itemId && f.userId === currentUserId)),
      });
      get().showToast('success', '已取消收藏');
    } else {
      set({
        favorites: [...favorites, { id: generateId(), itemId, userId: currentUserId }],
      });
      get().showToast('success', '已收藏');
    }
    return true;
  },

  createIntent: async (itemId, message) => {
    await delay(500);
    if (get().simulateFailure) {
      get().showToast('error', '发起置换意向失败，请稍后重试');
      return false;
    }
    const item = get().items.find((i) => i.id === itemId);
    if (!item || item.status !== 'active') {
      get().showToast('error', '该货品已下架或违规，无法发起置换');
      return false;
    }
    const newIntent: ExchangeIntent = {
      id: generateId(),
      itemId,
      buyerId: get().currentUserId,
      message,
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0],
    };
    set((state) => ({ intents: [...state.intents, newIntent] }));
    get().showToast('success', '置换意向已发送，等待对方回复');
    return true;
  },

  cancelIntent: async (intentId) => {
    await delay(300);
    if (get().simulateFailure) {
      get().showToast('error', '取消失败，请重试');
      return false;
    }
    set((state) => ({
      intents: state.intents.map((i) =>
        i.id === intentId ? { ...i, status: 'cancelled' } : i,
      ),
    }));
    get().showToast('success', '已取消置换意向');
    return true;
  },

  hasPendingIntent: (itemId) => {
    const { intents, currentUserId } = get();
    return intents.some(
      (i) => i.itemId === itemId && i.buyerId === currentUserId && i.status === 'pending',
    );
  },

  updateItem: async (itemId, data) => {
    await delay(500);
    if (get().simulateFailure) {
      get().showToast('error', '保存失败，请检查内容后重试');
      return false;
    }
    set((state) => ({
      items: state.items.map((i) => (i.id === itemId ? { ...i, ...data } : i)),
    }));
    get().showToast('success', '保存成功');
    return true;
  },

  setItemStatus: async (itemId, status, violationReason) => {
    await delay(300);
    if (get().simulateFailure) {
      get().showToast('error', '操作失败，请重试');
      return false;
    }
    set((state) => ({
      items: state.items.map((i) =>
        i.id === itemId ? { ...i, status, violationReason } : i,
      ),
    }));
    const messages: Record<ItemStatus, string> = {
      active: '已重新上架',
      offline: '已下架',
      violation: '已标记违规',
    };
    get().showToast('success', messages[status]);
    return true;
  },

  markViolation: async (itemId, reason) => {
    return get().setItemStatus(itemId, 'violation', reason);
  },

  restoreItem: async (itemId) => {
    return get().setItemStatus(itemId, 'active');
  },

  showToast: (type, message) => {
    const id = generateId();
    set((state) => ({ toasts: [...state.toasts, { id, type, message }] }));
    setTimeout(() => {
      get().removeToast(id);
    }, 3000);
  },

  removeToast: (id) => {
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
  },

  toggleSimulateFailure: () => {
    set((state) => ({ simulateFailure: !state.simulateFailure }));
  },

  getFilteredItems: () => {
    const { items, filters } = get();
    return items.filter((item) => {
      if (filters.city !== '全部' && item.city !== filters.city) return false;
      if (filters.category !== '全部' && item.category !== filters.category) return false;
      if (filters.condition !== '全部' && item.condition !== filters.condition) return false;
      return true;
    });
  },

  getMyPublishedItems: () => {
    const { items, currentUserId } = get();
    return items.filter((i) => i.publisherId === currentUserId);
  },

  getReceivedIntents: () => {
    const { intents, getMyPublishedItems } = get();
    const myItemIds = getMyPublishedItems().map((i) => i.id);
    return intents.filter((i) => myItemIds.includes(i.itemId));
  },

  getViolationItems: () => {
    return get().items.filter((i) => i.status === 'violation');
  },

  getPendingCount: () => {
    return get().items.filter((i) => i.status === 'violation').length;
  },

  getItemById: (id) => {
    return get().items.find((i) => i.id === id);
  },

  getCurrentUser: () => {
    return mockUsers.find((u) => u.id === get().currentUserId);
  },
}));
