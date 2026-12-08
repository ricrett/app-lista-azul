import { useState } from 'react';
import { ArrowLeft, Check, CheckCircle2, ShoppingBag } from 'lucide-react';
import { GroceryCartState } from '../types/grocery';

interface ShoppingChecklistViewProps {
  cart: GroceryCartState;
  onToggleCheck: (id: string) => void;
  onEditList: () => void;
  onFinishCart: () => void;
  onStartNewCart: () => void;
}

export function ShoppingChecklistView({
  cart,
  onToggleCheck,
  onEditList,
  onFinishCart,
  onStartNewCart,
}: ShoppingChecklistViewProps) {
  const [confirmPartialFinish, setConfirmPartialFinish] = useState(false);

  const totalCount = cart.items.length;
  const checkedItems = cart.items.filter((item) => item.checked);
  const pendingItems = cart.items.filter((item) => !item.checked);
  const checkedCount = checkedItems.length;
  const remainingCount = pendingItems.length;
  const progressPercent = totalCount > 0 ? Math.round((checkedCount / totalCount) * 100) : 0;
  const allChecked = totalCount > 0 && remainingCount === 0;

  const handleFinishClick = () => {
    if (allChecked) {
      onFinishCart();
      return;
    }
    setConfirmPartialFinish(true);
  };

  if (cart.stage === 'completed') {
    return (
      <section className="mx-auto max-w-5xl px-4 sm:px-6 py-12 sm:py-20">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 border border-blue-200">
            <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Carrinho finalizado
          </h1>

          <p className="mt-3 text-base text-slate-600 tabular-nums">
            {cart.title} · {checkedCount} de {totalCount}{' '}
            {totalCount === 1 ? 'item comprado' : 'itens comprados'}
          </p>

          <div className="mt-8">
            <button
              type="button"
              onClick={onStartNewCart}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>Iniciar novo carrinho</span>
            </button>
          </div>

          {totalCount > 0 && (
            <div className="mt-12 pt-8 border-t border-slate-200">
              <h2 className="text-sm font-semibold text-slate-900 mb-3">
                Itens comprados ({checkedCount})
              </h2>
              {checkedItems.length === 0 ? (
                <p className="text-sm text-slate-500">Nenhum item foi marcado nesta compra.</p>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {checkedItems.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-4 py-2.5 text-sm"
                    >
                      <span className="flex items-center gap-2.5 text-slate-800">
                        <Check className="h-4 w-4 text-blue-600 shrink-0" aria-hidden="true" />
                        <span>{item.name}</span>
                      </span>
                      <span className="text-slate-500 tabular-nums shrink-0">
                        {item.quantity} {item.unit}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {pendingItems.length > 0 && (
                <div className="mt-8">
                  <h2 className="text-sm font-semibold text-slate-500 mb-3">
                    Não marcados ({pendingItems.length})
                  </h2>
                  <ul className="divide-y divide-slate-100">
                    {pendingItems.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-4 py-2.5 text-sm text-slate-400"
                      >
                        <span>{item.name}</span>
                        <span className="tabular-nums shrink-0">
                          {item.quantity} {item.unit}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-4 sm:px-6 py-8 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left summary & finalize column */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24">
          <p className="text-xs font-medium text-blue-600">
            Etapa 2 de 2 · No supermercado
          </p>

          <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            {cart.title}
          </h1>

          <div className="mt-5">
            <div className="flex items-baseline justify-between gap-4 text-sm">
              <span className="font-medium text-slate-700 tabular-nums">
                {checkedCount} de {totalCount}{' '}
                {totalCount === 1 ? 'item marcado' : 'itens marcados'}
              </span>
              <span className="font-semibold text-blue-700 tabular-nums">
                {progressPercent}%
              </span>
            </div>

            <div
              className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-blue-100"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progresso dos itens no carrinho"
            >
              <div
                className="h-full rounded-full bg-blue-600 transition-all duration-200"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="mt-8 space-y-3">
            {allChecked && (
              <p className="text-sm font-medium text-blue-700">
                Todos os itens já estão no carrinho.
              </p>
            )}

            {!confirmPartialFinish ? (
              <button
                type="button"
                onClick={handleFinishClick}
                className={`w-full inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
                  allChecked
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-white text-blue-700 border border-blue-300 hover:bg-blue-50'
                }`}
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Finalizar carrinho</span>
              </button>
            ) : (
              <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4">
                <p className="text-sm font-medium text-slate-900">
                  {remainingCount === 1
                    ? 'Falta 1 item sem check.'
                    : `Faltam ${remainingCount} itens sem check.`}{' '}
                  Finalizar mesmo assim?
                </p>
                <div className="mt-3 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmPartialFinish(false);
                      onFinishCart();
                    }}
                    className="w-full min-h-[44px] rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
                  >
                    Sim, finalizar carrinho
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmPartialFinish(false)}
                    className="w-full min-h-[44px] rounded-xl px-4 text-sm font-medium text-slate-600 hover:bg-blue-100/60 transition-colors"
                  >
                    Continuar marcando
                  </button>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={onEditList}
              className="w-full inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium text-slate-500 hover:text-blue-700 hover:bg-blue-50/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Editar produtos da lista</span>
            </button>
          </div>
        </aside>

        {/* Right interactive checklist */}
        <div className="lg:col-span-8">
          <div className="pb-3 border-b border-slate-200 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-slate-900">
              {pendingItems.length > 0 ? 'Faltam pegar' : 'Lista completa'}
            </h2>
            <span className="text-sm text-slate-500 tabular-nums">
              {pendingItems.length} {pendingItems.length === 1 ? 'restante' : 'restantes'}
            </span>
          </div>

          {pendingItems.length > 0 ? (
            <ul className="divide-y divide-slate-200" aria-label="Itens a comprar">
              {pendingItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmPartialFinish(false);
                      onToggleCheck(item.id);
                    }}
                    role="checkbox"
                    aria-checked={false}
                    className="group flex w-full min-h-[60px] items-center justify-between gap-4 py-3.5 px-2 text-left hover:bg-blue-50/50 active:bg-blue-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg"
                  >
                    <span className="flex items-center gap-4 min-w-0">
                      <span
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-slate-300 bg-white group-hover:border-blue-600 transition-colors"
                        aria-hidden="true"
                      />
                      <span className="text-base font-medium text-slate-900 truncate">
                        {item.name}
                      </span>
                    </span>
                    <span className="text-sm font-medium text-slate-600 tabular-nums shrink-0">
                      {item.quantity} {item.unit}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="py-8 text-sm text-slate-500">
              Todos os produtos da sua lista foram marcados. Clique em{' '}
              <span className="font-medium text-blue-700">Finalizar carrinho</span> quando concluir.
            </div>
          )}

          {checkedItems.length > 0 && (
            <div className="mt-10">
              <div className="pb-3 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-sm font-semibold text-slate-500">
                  No carrinho
                </h2>
                <span className="text-xs font-medium text-slate-400 tabular-nums">
                  {checkedItems.length} {checkedItems.length === 1 ? 'marcado' : 'marcados'}
                </span>
              </div>

              <ul className="divide-y divide-slate-100" aria-label="Itens marcados no carrinho">
                {checkedItems.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmPartialFinish(false);
                        onToggleCheck(item.id);
                      }}
                      role="checkbox"
                      aria-checked={true}
                      className="group flex w-full min-h-[56px] items-center justify-between gap-4 py-3 px-2 text-left hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg"
                    >
                      <span className="flex items-center gap-4 min-w-0">
                        <span
                          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-blue-600 bg-blue-600 text-white transition-colors"
                          aria-hidden="true"
                        >
                          <Check className="h-4 w-4 stroke-[2.5]" />
                        </span>
                        <span className="text-base text-slate-400 line-through truncate">
                          {item.name}
                        </span>
                      </span>
                      <span className="text-sm text-slate-400 tabular-nums shrink-0">
                        {item.quantity} {item.unit}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
