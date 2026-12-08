/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { TopBar } from './components/TopBar';
import { StartCartView } from './components/StartCartView';
import { PlanningView } from './components/PlanningView';
import { ShoppingChecklistView } from './components/ShoppingChecklistView';
import { useGroceryCart } from './hooks/useGroceryCart';

export default function App() {
  const {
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
  } = useGroceryCart();

  const [showNewCartConfirm, setShowNewCartConfirm] = useState(false);

  const handleRequestNewCart = () => {
    const hasUnsavedProgress =
      (cart.stage === 'planning' ||
        cart.stage === 'confirming' ||
        cart.stage === 'shopping') &&
      cart.items.length > 0;

    if (hasUnsavedProgress) {
      setShowNewCartConfirm(true);
      return;
    }

    if (cart.stage === 'idle') {
      startNewCart();
    } else {
      resetToIdle();
    }
  };

  const handleGoHome = () => {
    if (
      (cart.stage === 'planning' ||
        cart.stage === 'confirming' ||
        cart.stage === 'shopping') &&
      cart.items.length > 0
    ) {
      setShowNewCartConfirm(true);
      return;
    }
    resetToIdle();
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <TopBar
        stage={cart.stage}
        itemCount={cart.items.length}
        onGoHome={handleGoHome}
        onGoPlanning={backToPlanning}
        onGoShopping={() => {
          if (
            cart.items.length > 0 &&
            (cart.stage === 'planning' || cart.stage === 'confirming')
          ) {
            confirmAndStartShopping();
          }
        }}
        onRequestNewCart={handleRequestNewCart}
      />

      {showNewCartConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="new-cart-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 backdrop-blur-[2px] p-4"
        >
          <div className="w-full max-w-md rounded-2xl border border-blue-100 bg-white p-6 shadow-xl shadow-blue-950/5">
            <h2
              id="new-cart-dialog-title"
              className="font-display text-lg font-bold text-slate-900"
            >
              Iniciar um novo carrinho?
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Você tem {cart.items.length}{' '}
              {cart.items.length === 1 ? 'produto' : 'produtos'} no carrinho atual. Ao iniciar um novo carrinho, a lista atual será limpa.
            </p>
            <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowNewCartConfirm(false)}
                className="min-h-[44px] rounded-xl px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors"
              >
                Manter lista atual
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowNewCartConfirm(false);
                  resetToIdle();
                }}
                className="min-h-[44px] rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
              >
                Iniciar novo carrinho
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1">
        {cart.stage === 'idle' && (
          <StartCartView lastSummary={lastSummary} onStartCart={startNewCart} />
        )}

        {(cart.stage === 'planning' || cart.stage === 'confirming') && (
          <PlanningView
            cart={cart}
            onUpdateTitle={updateCartTitle}
            onAddItem={addItem}
            onUpdateItem={updateItem}
            onRemoveItem={removeItem}
            onRequestConfirmation={requestConfirmation}
            onBackToPlanning={backToPlanning}
            onConfirmAndStartShopping={confirmAndStartShopping}
          />
        )}

        {(cart.stage === 'shopping' || cart.stage === 'completed') && (
          <ShoppingChecklistView
            cart={cart}
            onToggleCheck={toggleItemCheck}
            onEditList={backToPlanning}
            onFinishCart={finishCart}
            onStartNewCart={resetToIdle}
          />
        )}
      </main>
    </div>
  );
}
