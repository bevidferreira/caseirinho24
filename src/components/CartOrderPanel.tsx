import { Minus, Plus, ShoppingBag, Trash2, MessageCircle } from 'lucide-react';
import type { CartItem, CustomerInfo } from '../types/menu';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  formatEuro,
} from '../utils/formatters';

interface CartOrderPanelProps {
  items: CartItem[];
  customer: CustomerInfo;
  onUpdateCustomer: (next: CustomerInfo) => void;
  onIncrement: (cartItemId: string) => void;
  onDecrement: (cartItemId: string) => void;
  onRemove: (cartItemId: string) => void;
  onClearCart: () => void;
  compact?: boolean;
}

export function CartOrderPanel({
  items,
  customer,
  onUpdateCustomer,
  onIncrement,
  onDecrement,
  onRemove,
  onClearCart,
  compact = false,
}: CartOrderPanelProps) {
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const whatsappMessage = buildWhatsAppOrderMessage(items, customer);
  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-xl sm:rounded-2xl border border-[#141A16]/10 p-4 sm:p-7 text-center space-y-2">
        <div className="w-11 h-11 sm:w-14 sm:h-14 mx-auto rounded-xl sm:rounded-2xl bg-[#0E5A36]/10 text-[#0E5A36] flex items-center justify-center">
          <ShoppingBag className="w-5 h-5 sm:w-7 sm:h-7" />
        </div>
        <div className="space-y-1 max-w-sm mx-auto">
          <h3 className="font-display text-base sm:text-xl font-bold text-[#141A16]">
            O teu carrinho está vazio
          </h3>
          <p className="text-xs sm:text-sm text-[#525D56] leading-relaxed">
            Explora os nossos lanches, pastéis, bebidas e açaí acima e toca em
            &ldquo;+&rdquo; para montar a tua encomenda.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`grid grid-cols-1 ${
        compact ? 'gap-3' : 'lg:grid-cols-12 gap-4 lg:gap-7 items-start'
      }`}
    >
      {/* Itemized list */}
      <div
        className={`${
          compact ? '' : 'lg:col-span-7'
        } min-w-0 bg-white rounded-xl sm:rounded-2xl border border-[#141A16]/10 overflow-hidden`}
      >
        <div className="px-3 sm:px-5 py-2.5 sm:py-3 border-b border-[#141A16]/10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <h3 className="font-display text-sm sm:text-lg font-bold text-[#141A16] truncate">
              Resumo da Encomenda
            </h3>
            <span className="text-xs font-semibold text-[#525D56] tabular-nums shrink-0">
              · {totalCount} {totalCount === 1 ? 'artigo' : 'artigos'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClearCart}
            className="text-xs font-semibold text-[#525D56] hover:text-red-700 transition-colors min-h-[32px] px-2 shrink-0"
          >
            Limpar
          </button>
        </div>

        <ul className="divide-y divide-[#141A16]/8">
          {items.map((item) => {
            const lineSubtotal = item.unitPrice * item.quantity;
            return (
              <li
                key={item.cartItemId}
                className="p-2.5 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3"
              >
                <div className="space-y-0.5 min-w-0 flex-1">
                  <div className="flex items-baseline justify-between sm:justify-start gap-2">
                    <h4 className="font-display font-bold text-sm sm:text-base text-[#141A16] truncate">
                      {item.name}
                    </h4>
                    <span className="text-[11px] sm:text-xs text-[#525D56] tabular-nums shrink-0">
                      {formatEuro(item.unitPrice)} / un.
                    </span>
                  </div>
                  {item.details && (
                    <p className="text-[11px] sm:text-xs text-[#4A1C6B] font-medium leading-snug break-words">
                      {item.details}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-4 shrink-0">
                  <div className="flex items-center gap-0.5 bg-[#FAF9F6] border border-[#141A16]/12 rounded-lg sm:rounded-xl p-0.5">
                    <button
                      type="button"
                      onClick={() => onDecrement(item.cartItemId)}
                      aria-label={`Diminuir quantidade de ${item.name}`}
                      className="w-7 h-7 sm:w-9 sm:h-9 rounded-md sm:rounded-lg flex items-center justify-center text-[#141A16] hover:bg-white transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </button>
                    <span className="min-w-[1.35rem] text-center text-xs sm:text-sm font-bold tabular-nums text-[#141A16]">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onIncrement(item.cartItemId)}
                      aria-label={`Aumentar quantidade de ${item.name}`}
                      className="w-7 h-7 sm:w-9 sm:h-9 rounded-md sm:rounded-lg flex items-center justify-center text-[#141A16] hover:bg-white transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1 sm:gap-3">
                    <span className="min-w-[3.75rem] sm:min-w-[4.75rem] text-right font-extrabold tabular-nums text-[#0E5A36] text-sm sm:text-base">
                      {formatEuro(lineSubtotal)}
                    </span>

                    <button
                      type="button"
                      onClick={() => onRemove(item.cartItemId)}
                      aria-label={`Remover ${item.name} do carrinho`}
                      className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center text-[#525D56] hover:text-red-700 hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="px-3 sm:px-5 py-2.5 sm:py-3 bg-[#FAF9F6] border-t border-[#141A16]/10 flex items-center justify-between">
          <span className="text-sm sm:text-base font-bold text-[#141A16]">
            Total
          </span>
          <span className="text-lg sm:text-2xl font-extrabold tabular-nums text-[#0E5A36]">
            {formatEuro(totalAmount)}
          </span>
        </div>
      </div>

      {/* Customer details & WhatsApp finalization */}
      <div
        className={`${
          compact ? '' : 'lg:col-span-5'
        } min-w-0 bg-white rounded-xl sm:rounded-2xl border border-[#141A16]/10 p-3 sm:p-5 space-y-3`}
      >
        <div className="space-y-0.5">
          <h3 className="font-display text-sm sm:text-lg font-bold text-[#141A16]">
            Os seus dados para encomenda
          </h3>
          <p className="text-[11px] sm:text-xs text-[#525D56]">
            Preencha o seu nome e eventuais observações antes de abrir o WhatsApp.
          </p>
        </div>

        <div className="space-y-2.5">
          <div>
            <label
              htmlFor={compact ? 'drawer-customer-name' : 'page-customer-name'}
              className="block text-xs sm:text-sm font-semibold text-[#141A16] mb-1"
            >
              Nome
            </label>
            <input
              id={compact ? 'drawer-customer-name' : 'page-customer-name'}
              type="text"
              value={customer.name}
              onChange={(e) =>
                onUpdateCustomer({ ...customer, name: e.target.value })
              }
              placeholder="Ex.: Maria Silva"
              className="w-full min-h-[40px] px-3 py-2 rounded-lg sm:rounded-xl border border-[#141A16]/15 bg-[#FAF9F6] text-sm text-[#141A16] placeholder:text-[#525D56]/60 focus:outline-none focus:border-[#0E5A36] focus:bg-white transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor={compact ? 'drawer-customer-notes' : 'page-customer-notes'}
              className="block text-xs sm:text-sm font-semibold text-[#141A16] mb-1"
            >
              Observações da encomenda
            </label>
            <textarea
              id={compact ? 'drawer-customer-notes' : 'page-customer-notes'}
              rows={2}
              value={customer.notes}
              onChange={(e) =>
                onUpdateCustomer({ ...customer, notes: e.target.value })
              }
              placeholder="Ex.: Morada de entrega, hora pretendida ou preferência"
              className="w-full px-3 py-2 rounded-lg sm:rounded-xl border border-[#141A16]/15 bg-[#FAF9F6] text-sm text-[#141A16] placeholder:text-[#525D56]/60 focus:outline-none focus:border-[#0E5A36] focus:bg-white transition-colors resize-none"
            />
          </div>
        </div>

        <div className="rounded-lg sm:rounded-xl bg-[#0E5A36]/[0.05] border border-[#0E5A36]/15 p-2.5 sm:p-3">
          <p className="text-[11px] font-semibold text-[#0E5A36] mb-1">
            Pré-visualização da mensagem WhatsApp
          </p>
          <pre className="text-[11px] sm:text-xs text-[#141A16]/85 whitespace-pre-wrap break-words font-sans leading-relaxed max-h-28 overflow-y-auto">
            {whatsappMessage}
          </pre>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full min-h-[44px] sm:min-h-[50px] px-3.5 py-2.5 rounded-xl bg-[#F2B705] hover:bg-[#DDA600] active:scale-[0.99] text-[#141A16] font-extrabold text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 text-center shadow-sm transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E5A36]"
        >
          <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#0E5A36] shrink-0" />
          <span>FINALIZAR ENCOMENDA PELO WHATSAPP</span>
        </a>
      </div>
    </div>
  );
}
