import { MessageCircle } from 'lucide-react';
import {
  PIZZA_CATALOG,
  PIZZA_PLACEHOLDER_SLOTS,
  RESTAURANT_INFO,
} from '../data/menuData';
import type { Product } from '../types/menu';
import { formatEuro, buildWhatsAppUrl } from '../utils/formatters';
import { HorizontalCategoryRail } from './HorizontalCategoryRail';
import { ProductCard } from './ProductCard';

interface PizzaSectionProps {
  getQuantity: (productId: string) => number;
  onAddProduct: (product: Product) => void;
  onDecrementProduct: (productId: string) => void;
}

export function PizzaSection({
  getQuantity,
  onAddProduct,
  onDecrementProduct,
}: PizzaSectionProps) {
  const hasOfficialPizzas = PIZZA_CATALOG.length > 0;

  return (
    <section
      id="pizzas"
      className="py-4 sm:py-10 border-t border-[#141A16]/8"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <HorizontalCategoryRail
          title="Pizzas"
          subtitle="Consulte os sabores e tamanhos disponíveis."
        >
          {hasOfficialPizzas
            ? PIZZA_CATALOG.flatMap((pizza) =>
                pizza.sizes.map((size) => {
                  const itemAsProduct: Product = {
                    id: `${pizza.id}-${size.label.toLowerCase()}`,
                    name: `${pizza.name} (${size.label})`,
                    description: pizza.ingredients,
                    price: size.price,
                    category: 'pizzas',
                    image:
                      pizza.image || PIZZA_PLACEHOLDER_SLOTS[0].image,
                  };
                  return (
                    <ProductCard
                      key={itemAsProduct.id}
                      product={itemAsProduct}
                      quantityInCart={getQuantity(itemAsProduct.id)}
                      onAdd={onAddProduct}
                      onDecrement={onDecrementProduct}
                    />
                  );
                })
              )
            : PIZZA_PLACEHOLDER_SLOTS.map((slot) => {
                const inquiryMessage = `Olá, ${RESTAURANT_INFO.name}! Gostaria de consultar os sabores e tamanhos disponíveis para Pizzas (${slot.title}).`;
                return (
                  <article
                    key={slot.id}
                    className="group snap-start shrink-0 w-[190px] sm:w-[284px] bg-white rounded-xl sm:rounded-2xl border border-[#141A16]/10 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="aspect-[6/5] w-full overflow-hidden bg-[#F2F1EC]">
                      <img
                        src={slot.image}
                        alt={`Pizzas Caseirinho 24 — ${slot.title}`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="p-2.5 sm:p-3.5 flex-1 flex flex-col justify-between gap-2 sm:gap-3">
                      <div className="space-y-0.5">
                        <h4 className="font-display text-[13.5px] sm:text-[16px] font-bold text-[#141A16] leading-snug">
                          {slot.title}
                        </h4>
                        <p className="text-[11px] sm:text-[13px] text-[#525D56] leading-snug">
                          {slot.description}
                        </p>
                      </div>

                      <div className="pt-1.5 border-t border-[#141A16]/8 flex items-center justify-between gap-1.5">
                        <span className="text-[11px] sm:text-xs font-semibold text-[#0E5A36] leading-tight">
                          Sob consulta
                        </span>
                        <a
                          href={buildWhatsAppUrl(inquiryMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[34px] sm:min-h-[38px] rounded-lg bg-[#0E5A36] text-white text-[11px] sm:text-xs font-semibold hover:bg-[#093E24] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#F2B705]" />
                          Consultar
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
        </HorizontalCategoryRail>

        {hasOfficialPizzas && (
          <p className="mt-3 text-xs text-[#525D56]">
            Preços em Euro ({formatEuro(0).replace('0,00 ', '')}).
          </p>
        )}
      </div>
    </section>
  );
}
