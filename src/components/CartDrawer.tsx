import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { CartItem, CustomerInfo } from '../types/menu';
import { CartOrderPanel } from './CartOrderPanel';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  customer: CustomerInfo;
  onUpdateCustomer: (next: CustomerInfo) => void;
  onIncrement: (cartItemId: string) => void;
  onDecrement: (cartItemId: string) => void;
  onRemove: (cartItemId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  customer,
  onUpdateCustomer,
  onIncrement,
  onDecrement,
  onRemove,
  onClearCart,
}: CartDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Carrinho de compras Caseirinho 24"
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      <aside className="relative z-10 w-full max-w-lg bg-[#FAF9F6] h-dvh overflow-y-auto shadow-2xl flex flex-col">
        <div className="sticky top-0 z-20 bg-[#0E5A36] text-white px-3.5 sm:px-5 py-3 sm:py-4 flex items-center justify-between border-b border-white/15">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight">
              O Seu Carrinho
            </h2>
            <p className="text-[11px] sm:text-xs text-white/80">
              Caseirinho 24 · Encomenda pelo WhatsApp
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar carrinho"
            className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-[#F2B705]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-3 sm:p-5 flex-1">
          <CartOrderPanel
            items={items}
            customer={customer}
            onUpdateCustomer={onUpdateCustomer}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
            onRemove={onRemove}
            onClearCart={onClearCart}
            compact
          />
        </div>
      </aside>
    </div>
  );
}
