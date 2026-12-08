import { CartStage } from '../types/grocery';

interface TopBarProps {
  stage: CartStage;
  itemCount: number;
  onGoHome: () => void;
  onGoPlanning: () => void;
  onGoShopping: () => void;
  onRequestNewCart: () => void;
}

export function TopBar({
  stage,
  itemCount,
  onGoHome,
  onGoPlanning,
  onGoShopping,
  onRequestNewCart,
}: TopBarProps) {
  const isPlanning = stage === 'planning' || stage === 'confirming';
  const isShopping = stage === 'shopping' || stage === 'completed';
  const canVisitShopping = itemCount > 0 && stage !== 'idle';

  return (
    <header className="sticky top-0 z-30 border-b border-blue-100 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-8 px-4 sm:px-6">
        <button
          type="button"
          onClick={onGoHome}
          className="font-display text-lg font-bold tracking-tight text-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 rounded"
        >
          Lista Azul
        </button>

        <nav
          aria-label="Etapas da compra"
          className="hidden sm:flex items-center gap-6 text-sm font-medium"
        >
          <button
            type="button"
            onClick={onGoHome}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-t ${
              stage === 'idle'
                ? 'border-blue-600 text-blue-700'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            Início
          </button>

          <button
            type="button"
            onClick={onGoPlanning}
            disabled={stage === 'idle' || stage === 'completed'}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-t ${
              isPlanning
                ? 'border-blue-600 text-blue-700'
                : stage === 'idle' || stage === 'completed'
                  ? 'border-transparent text-slate-300 cursor-not-allowed'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            Cadastrar itens
          </button>

          <button
            type="button"
            onClick={onGoShopping}
            disabled={!canVisitShopping}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-t ${
              isShopping
                ? 'border-blue-600 text-blue-700'
                : !canVisitShopping
                  ? 'border-transparent text-slate-300 cursor-not-allowed'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            Checklist
          </button>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onRequestNewCart}
            className="min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 active:scale-[0.98] rounded-lg transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Novo carrinho
          </button>
        </div>
      </div>
    </header>
  );
}
