import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RESTAURANT_INFO } from '../data/menuData';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Erro de renderização no Caseirinho 24:', error, errorInfo);
  }

  handleReload = (): void => {
    try {
      localStorage.removeItem('caseirinho24_cart_v1');
    } catch {
      // Ignore storage cleanup errors
    }
    window.location.reload();
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-dvh flex items-center justify-center bg-[#FAF9F6] text-[#141A16] p-4">
          <div className="max-w-md w-full bg-white rounded-2xl border border-[#141A16]/12 p-6 text-center space-y-4 shadow-sm">
            <h1 className="font-display text-2xl font-extrabold text-[#0E5A36]">
              {RESTAURANT_INFO.name}
            </h1>
            <p className="text-sm text-[#525D56] leading-relaxed">
              Ocorreu um problema inesperado ao apresentar o cardápio.
              Clique abaixo para recarregar a página ou encomende diretamente
              pelo WhatsApp.
            </p>
            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <button
                type="button"
                onClick={this.handleReload}
                className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0E5A36] text-white font-bold text-sm hover:bg-[#093E24] transition-colors"
              >
                Recarregar página
              </button>
              <a
                href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#F2B705] text-[#141A16] font-extrabold text-sm flex items-center justify-center hover:bg-[#DDA600] transition-colors"
              >
                WhatsApp {RESTAURANT_INFO.whatsappDisplay}
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
