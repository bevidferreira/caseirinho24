import type { CartItem, CustomerInfo } from '../types/menu';
import { RESTAURANT_INFO } from '../data/menuData';

export function formatEuro(value: number): string {
  return `${value.toFixed(2).replace('.', ',')} €`;
}

export function buildWhatsAppOrderMessage(
  items: CartItem[],
  customer: CustomerInfo
): string {
  const total = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const itemLines = items.map((item) => {
    const subtotal = item.unitPrice * item.quantity;
    const detailsText = item.details ? ` (${item.details})` : '';
    return `${item.quantity}x ${item.name}${detailsText} — ${formatEuro(subtotal)}`;
  });

  const cleanName = customer.name.trim() || '______';
  const cleanNotes = customer.notes.trim() || '______';

  return [
    `Olá, ${RESTAURANT_INFO.name}! Gostaria de fazer a seguinte encomenda:`,
    '',
    ...itemLines,
    '',
    `Total: ${formatEuro(total)}`,
    '',
    `Nome: ${cleanName}`,
    `Observações: ${cleanNotes}`,
    '',
    'Obrigado!',
  ].join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}
