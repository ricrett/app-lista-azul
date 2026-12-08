import { useState, useEffect, useCallback } from 'react';
import {
  CartStage,
  CompletedSummary,
  GroceryCartState,
  GroceryItem,
  UnitType,
} from '../types/grocery';

const STORAGE_KEY = 'lista_azul_active_cart_v1';
const LAST_SUMMARY_KEY = 'lista_azul_last_summary_v1';

function createEmptyCart(title = '', stage: CartStage = 'idle'): GroceryCartState {
  return {
    id: crypto.randomUUID(),
    title: title.trim() || 'Compras de Supermercado',
    stage,
    items: [],
    createdAt: new Date().toISOString(),
  };
}

function loadInitialCart(): GroceryCartState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyCart('', 'idle');
    const parsed = JSON.parse(raw) as GroceryCartState;
    if (parsed && Array.isArray(parsed.items) && parsed.stage) {
      return parsed;
    }
  } catch {
    // Fallback cleanly if storage is unavailable or corrupted
  }
  return createEmptyCart('', 'idle');
}

function loadLastSummary(): CompletedSummary | null {
  try {
    const raw = localStorage.getItem(LAST_SUMMARY_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as CompletedSummary;
  } catch {
    return null;
  }
}

export function useGroceryCart() {
  const [cart, setCart] = useState<GroceryCartState>(loadInitialCart);
  const [lastSummary, setLastSummary] = useState<CompletedSummary | null>(loadLastSummary);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  const startNewCart = useCallback((customTitle?: string) => {
    setCart(createEmptyCart(customTitle || 'Compras de Supermercado', 'planning'));
  }, []);

  const updateCartTitle = useCallback((title: string) => {
    setCart((prev) => ({
      ...prev,
      title,
    }));
  }, []);

  const addItem = useCallback((name: string, quantity: number, unit: UnitType) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const safeQuantity = Number.isFinite(quantity) && quantity > 0 ? quantity : 1;

    setCart((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          id: crypto.randomUUID(),
          name: trimmed,
          quantity: safeQuantity,
          unit,
          checked: false,
        },
      ],
    }));
  }, []);

  const updateItem = useCallback(
    (id: string, updates: Partial<Pick<GroceryItem, 'name' | 'quantity' | 'unit'>>) => {
      setCart((prev) => ({
        ...prev,
        items: prev.items.map((item) =>
          item.id === id ? { ...item, ...updates } : item
        ),
      }));
    },
    []
  );

  const removeItem = useCallback((id: string) => {
    setCart((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
    }));
  }, []);

  const requestConfirmation = useCallback(() => {
    setCart((prev) => {
      if (prev.items.length === 0) return prev;
      return {
        ...prev,
        title: prev.title.trim() || 'Compras de Supermercado',
        stage: 'confirming',
      };
    });
  }, []);

  const backToPlanning = useCallback(() => {
    setCart((prev) => ({
      ...prev,
      stage: 'planning',
    }));
  }, []);

  const confirmAndStartShopping = useCallback(() => {
    setCart((prev) => {
      if (prev.items.length === 0) return prev;
      return {
        ...prev,
        title: prev.title.trim() || 'Compras de Supermercado',
        stage: 'shopping',
      };
    });
  }, []);

  const toggleItemCheck = useCallback((id: string) => {
    setCart((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      ),
    }));
  }, []);

  const finishCart = useCallback(() => {
    setCart((prev) => {
      const completedAt = new Date().toISOString();
      const boughtCount = prev.items.filter((i) => i.checked).length;
      const summary: CompletedSummary = {
        title: prev.title.trim() || 'Compras de Supermercado',
        boughtCount,
        totalCount: prev.items.length,
        completedAt,
      };
      setLastSummary(summary);
      try {
        localStorage.setItem(LAST_SUMMARY_KEY, JSON.stringify(summary));
      } catch {
        // Ignore storage errors
      }
      return {
        ...prev,
        stage: 'completed',
        completedAt,
      };
    });
  }, []);

  const resetToIdle = useCallback(() => {
    setCart(createEmptyCart('', 'idle'));
  }, []);

  return {
    cart,
    lastSummary,
    startNewCart,
    updateCartTitle,
    addItem,
    updateItem,
    removeItem,
    requestConfirmation,
    backToPlanning,
    confirmAndStartShopping,
    toggleItemCheck,
    finishCart,
    resetToIdle,
  };
}
