import React, { useState } from 'react';
import { ArrowRight, ShoppingCart } from 'lucide-react';
import { CompletedSummary } from '../types/grocery';

interface StartCartViewProps {
  lastSummary: CompletedSummary | null;
  onStartCart: (title?: string) => void;
}

export function StartCartView({ lastSummary, onStartCart }: StartCartViewProps) {
  const [title, setTitle] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStartCart(title);
  };

  const formatLastDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(iso));
    } catch {
      return '';
    }
  };

  return (
    <section className="mx-auto max-w-5xl px-4 sm:px-6 py-14 sm:py-24">
      <div className="max-w-2xl">
        <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
          <ShoppingCart className="h-6 w-6" aria-hidden="true" />
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 text-balance leading-[1.15]">
          Organize sua lista de supermercado sem distrações.
        </h1>

        <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
          Inicie um novo carrinho, cadastre e confirme os produtos que precisa comprar e marque cada item no corredor até finalizar.
        </p>

        <form onSubmit={handleSubmit} className="mt-10 max-w-lg">
          <label
            htmlFor="cart-name-input"
            className="block text-sm font-medium text-slate-700 mb-2"
          >
            Nome do carrinho (opcional)
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              id="cart-name-input"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Compras da semana"
              maxLength={60}
              className="flex-1 min-h-[48px] rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
            <button
              type="submit"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <span>Iniciar novo carrinho</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </form>

        <div className="mt-14 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
          <div>
            <p className="font-semibold text-slate-900">1. Novo carrinho</p>
            <p className="mt-1 text-slate-500">Comece uma lista limpa para a ida ao mercado.</p>
          </div>
          <div>
            <p className="font-semibold text-slate-900">2. Cadastrar e confirmar</p>
            <p className="mt-1 text-slate-500">Adicione quantidades e revise tudo antes de sair.</p>
          </div>
          <div>
            <p className="font-semibold text-slate-900">3. Checklist rápido</p>
            <p className="mt-1 text-slate-500">Marque cada produto com um toque até finalizar.</p>
          </div>
        </div>

        {lastSummary && (
          <p className="mt-8 text-xs sm:text-sm text-slate-500 tabular-nums">
            Último carrinho finalizado · {lastSummary.title} · {lastSummary.boughtCount} de {lastSummary.totalCount} itens · {formatLastDate(lastSummary.completedAt)}
          </p>
        )}
      </div>
    </section>
  );
}
