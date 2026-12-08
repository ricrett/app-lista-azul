import React, { useRef, useState } from 'react';
import { ArrowLeft, Check, Minus, Plus, Trash2 } from 'lucide-react';
import { GroceryCartState, UNIT_OPTIONS, UnitType } from '../types/grocery';

interface PlanningViewProps {
  cart: GroceryCartState;
  onUpdateTitle: (title: string) => void;
  onAddItem: (name: string, quantity: number, unit: UnitType) => void;
  onUpdateItem: (
    id: string,
    updates: { name?: string; quantity?: number; unit?: UnitType }
  ) => void;
  onRemoveItem: (id: string) => void;
  onRequestConfirmation: () => void;
  onBackToPlanning: () => void;
  onConfirmAndStartShopping: () => void;
}

const QUICK_SUGGESTIONS: { name: string; quantity: number; unit: UnitType }[] = [
  { name: 'Arroz branco 5kg', quantity: 1, unit: 'pct' },
  { name: 'Feijão carioca 1kg', quantity: 2, unit: 'pct' },
  { name: 'Leite integral', quantity: 4, unit: 'L' },
  { name: 'Café torrado e moído', quantity: 1, unit: 'pct' },
];

export function PlanningView({
  cart,
  onUpdateTitle,
  onAddItem,
  onUpdateItem,
  onRemoveItem,
  onRequestConfirmation,
  onBackToPlanning,
  onConfirmAndStartShopping,
}: PlanningViewProps) {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState<number>(1);
  const [unit, setUnit] = useState<UnitType>('un');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const nameInputRef = useRef<HTMLInputElement>(null);

  const isConfirming = cart.stage === 'confirming';
  const totalItems = cart.items.length;

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      nameInputRef.current?.focus();
      return;
    }
    onAddItem(name, quantity, unit);
    setName('');
    setQuantity(1);
    setUnit('un');
    nameInputRef.current?.focus();
  };

  const startEditing = (id: string, currentName: string) => {
    if (isConfirming) return;
    setEditingId(id);
    setEditingName(currentName);
  };

  const commitEditing = (id: string) => {
    const trimmed = editingName.trim();
    if (trimmed) {
      onUpdateItem(id, { name: trimmed });
    }
    setEditingId(null);
  };

  return (
    <section className="mx-auto max-w-5xl px-4 sm:px-6 py-8 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left summary and confirmation column */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24">
          <p className="text-xs font-medium text-blue-600">
            Etapa 1 de 2 · {isConfirming ? 'Confirmar lista' : 'Cadastrar produtos'}
          </p>

          <div className="mt-2">
            <label htmlFor="active-cart-title" className="sr-only">
              Nome do carrinho
            </label>
            <input
              id="active-cart-title"
              type="text"
              value={cart.title}
              disabled={isConfirming}
              onChange={(e) => onUpdateTitle(e.target.value)}
              placeholder="Nome do carrinho"
              className="w-full font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 bg-transparent border-b border-transparent hover:border-slate-200 focus:border-blue-600 focus:outline-none py-1 transition-colors disabled:hover:border-transparent"
            />
          </div>

          <div className="mt-4 flex items-baseline gap-2 text-slate-600">
            <span className="font-display text-3xl font-bold text-blue-700 tabular-nums">
              {totalItems}
            </span>
            <span className="text-sm">
              {totalItems === 1 ? 'produto cadastrado' : 'produtos cadastrados'}
            </span>
          </div>

          {!isConfirming ? (
            <div className="mt-8 space-y-3">
              <button
                type="button"
                disabled={totalItems === 0}
                onClick={onRequestConfirmation}
                className="w-full inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 active:scale-[0.98] disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <span>Confirmar produtos</span>
              </button>
              <p className="text-xs text-slate-500 leading-relaxed">
                {totalItems === 0
                  ? 'Adicione pelo menos um produto para revisar e confirmar sua lista.'
                  : 'Revise e confirme os itens antes de abrir a tela de checklist.'}
              </p>
            </div>
          ) : (
            <div className="mt-8 rounded-xl border border-blue-200 bg-blue-50/70 p-5">
              <h2 className="font-display text-base font-bold text-slate-900">
                Tudo certo com a lista?
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                Confirme os {totalItems} {totalItems === 1 ? 'produto' : 'produtos'} ao lado para iniciar o checklist no supermercado.
              </p>

              <div className="mt-5 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={onConfirmAndStartShopping}
                  className="w-full inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Confirmar e ir às compras</span>
                </button>
                <button
                  type="button"
                  onClick={onBackToPlanning}
                  className="w-full inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-100/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Voltar e editar</span>
                </button>
              </div>
            </div>
          )}
        </aside>

        {/* Right product entry & clean hairline-divided list */}
        <div className="lg:col-span-8">
          {!isConfirming ? (
            <form onSubmit={handleAddSubmit} className="pb-8 border-b border-slate-200">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-6">
                  <label htmlFor="product-name" className="block text-xs font-medium text-slate-600 mb-1.5">
                    Produto
                  </label>
                  <input
                    ref={nameInputRef}
                    id="product-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: Tomate italiano"
                    maxLength={80}
                    autoFocus
                    className="w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>

                <div className="grid grid-cols-2 sm:col-span-4 gap-2">
                  <div>
                    <label htmlFor="product-qty" className="block text-xs font-medium text-slate-600 mb-1.5">
                      Qtd.
                    </label>
                    <input
                      id="product-qty"
                      type="number"
                      min={1}
                      max={999}
                      step="1"
                      value={quantity}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setQuantity(val > 0 ? val : 1);
                      }}
                      className="w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-3 text-base text-slate-900 tabular-nums focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="product-unit" className="block text-xs font-medium text-slate-600 mb-1.5">
                      Unidade
                    </label>
                    <select
                      id="product-unit"
                      value={unit}
                      onChange={(e) => setUnit(e.target.value as UnitType)}
                      className="w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-2.5 text-base text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    >
                      {UNIT_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="sm:col-span-2 flex items-end">
                  <button
                    type="submit"
                    className="w-full min-h-[46px] rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-700 active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  >
                    Adicionar
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <div className="pb-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Resumo dos produtos para compra
              </h2>
              <span className="text-sm text-slate-500 tabular-nums whitespace-nowrap">
                {totalItems} {totalItems === 1 ? 'item' : 'itens'}
              </span>
            </div>
          )}

          {totalItems === 0 ? (
            <div className="py-12">
              <p className="text-base text-slate-500">
                Sua lista está vazia. Digite o primeiro produto acima e pressione Enter ou clique em Adicionar.
              </p>

              <div className="mt-6">
                <p className="text-xs font-medium text-slate-400 mb-2">
                  Sugestões rápidas para começar
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {QUICK_SUGGESTIONS.map((item) => (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => onAddItem(item.name, item.quantity, item.unit)}
                      className="min-h-[40px] text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline underline-offset-4 transition-colors"
                    >
                      + {item.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-slate-200" aria-label="Produtos cadastrados">
              {cart.items.map((item, index) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-4 py-3.5 min-h-[60px]"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <span className="w-6 text-xs font-medium text-slate-400 tabular-nums shrink-0">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    {editingId === item.id ? (
                      <input
                        type="text"
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                        onBlur={() => commitEditing(item.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            commitEditing(item.id);
                          } else if (e.key === 'Escape') {
                            setEditingId(null);
                          }
                        }}
                        autoFocus
                        className="w-full min-h-[40px] rounded-lg border border-blue-500 px-2.5 text-base text-slate-900 focus:outline-none"
                      />
                    ) : (
                      <button
                        type="button"
                        disabled={isConfirming}
                        onClick={() => startEditing(item.id, item.name)}
                        title={isConfirming ? undefined : 'Clique para editar o nome'}
                        className={`text-left text-base font-medium text-slate-900 truncate ${
                          isConfirming
                            ? 'cursor-default'
                            : 'hover:text-blue-700 cursor-text'
                        }`}
                      >
                        {item.name}
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {isConfirming ? (
                      <span className="text-sm font-medium text-slate-600 tabular-nums">
                        {item.quantity} {item.unit}
                      </span>
                    ) : (
                      <>
                        <div className="flex items-center border border-slate-200 rounded-lg bg-white">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateItem(item.id, {
                                quantity: Math.max(1, item.quantity - 1),
                              })
                            }
                            aria-label={`Diminuir quantidade de ${item.name}`}
                            className="flex h-10 w-10 items-center justify-center text-slate-500 hover:text-blue-700 hover:bg-blue-50 rounded-l-lg transition-colors"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[52px] px-1 text-center text-sm font-medium text-slate-800 tabular-nums">
                            {item.quantity} {item.unit}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateItem(item.id, {
                                quantity: item.quantity + 1,
                              })
                            }
                            aria-label={`Aumentar quantidade de ${item.name}`}
                            className="flex h-10 w-10 items-center justify-center text-slate-500 hover:text-blue-700 hover:bg-blue-50 rounded-r-lg transition-colors"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remover ${item.name}`}
                          className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 hover:text-blue-700 hover:bg-blue-50 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
