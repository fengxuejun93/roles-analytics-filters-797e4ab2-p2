export type Role = 'publisher' | 'buyer' | 'operator';

export type ItemStatus = 'active' | 'offline' | 'violation';

export type IntentStatus = 'pending' | 'accepted' | 'rejected' | 'cancelled';

export interface User {
  id: string;
  name: string;
  role: Role;
  avatar?: string;
}

export interface Item {
  id: string;
  title: string;
  description: string;
  city?: string;
  condition?: string;
  expectedCategory?: string;
  imageUrl: string;
  publisherId: string;
  status: ItemStatus;
  violationReason?: string;
  createdAt: string;
  category: string;
}

export interface ExchangeIntent {
  id: string;
  itemId: string;
  buyerId: string;
  message: string;
  status: IntentStatus;
  createdAt: string;
}

export interface Favorite {
  id: string;
  itemId: string;
  userId: string;
}

export interface Filters {
  city: string;
  category: string;
  condition: string;
}

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}
