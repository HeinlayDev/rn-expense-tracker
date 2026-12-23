import type { ComponentProps } from 'react';
import type Ionicons from '@expo/vector-icons/Ionicons';
import type { CategoryId } from '../types';

type IconName = ComponentProps<typeof Ionicons>['name'];

export interface Category {
  id: CategoryId;
  icon: IconName;
  color: string;
}

export const CATEGORIES: Category[] = [
  { id: 'food', icon: 'fast-food-outline', color: '#F97316' },
  { id: 'transport', icon: 'train-outline', color: '#3B82F6' },
  { id: 'shopping', icon: 'bag-handle-outline', color: '#A855F7' },
  { id: 'bills', icon: 'receipt-outline', color: '#EF4444' },
  { id: 'health', icon: 'medkit-outline', color: '#10B981' },
  { id: 'fun', icon: 'game-controller-outline', color: '#EC4899' },
  { id: 'other', icon: 'ellipsis-horizontal-circle-outline', color: '#64748B' },
];

export function getCategory(id: CategoryId): Category {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[CATEGORIES.length - 1];
}
