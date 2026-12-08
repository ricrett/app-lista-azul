export type UnitType = 'un' | 'kg' | 'g' | 'L' | 'ml' | 'pct' | 'cx';

export const UNIT_OPTIONS: { value: UnitType; label: string }[] = [
  { value: 'un', label: 'un' },
  { value: 'kg', label: 'kg' },
  { value: 'g', label: 'g' },
  { value: 'L', label: 'L' },
  { value: 'ml', label: 'ml' },
  { value: 'pct', label: 'pct' },
  { value: 'cx', label: 'cx' },
];

export interface GroceryItem {
  id: string;
  name: string;
  quantity: number;
  unit: UnitType;
  checked: boolean;
}

export type CartStage = 'idle' | 'planning' | 'confirming' | 'shopping' | 'completed';

export interface GroceryCartState {
  id: string;
  title: string;
  stage: CartStage;
  items: GroceryItem[];
  createdAt: string;
  completedAt?: string;
}

export interface CompletedSummary {
  title: string;
  boughtCount: number;
  totalCount: number;
  completedAt: string;
}
