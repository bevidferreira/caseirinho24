import { Plus, Minus } from 'lucide-react';
import type { Product } from '../types/menu';
import { formatEuro } from '../utils/formatters';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  quantityInCart: number;
  onAdd: (product: Product) => void;
  onDecrement: (productId: string) => void;
}

export function ProductCard({
  product,
  quantityInCart,
  onAdd,
  onDecrement,
}: ProductCardProps) {
  return (
    <article className="group snap-start shrink-0 w-[156px] sm:w-[248px] bg-white rounded-xl sm:rounded-2xl border border-[#141A16]/10 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="aspect-[6/5] w-full overflow-hidden bg-[#F2F1EC]">
        <ProductVisual image={product.image} name={product.name} />
      </div>

      <div className="p-2.5 sm:p-3.5 flex-1 flex flex-col justify-between gap-2 sm:gap-3">
        <div className="space-y-0.5 sm:space-y-1">
          <h4 className="font-display text-[13px] sm:text-[16px] font-bold text-[#141A16] leading-snug line-clamp-1">
            {product.name}
          </h4>
          <p className="text-[11px] sm:text-[13px] text-[#525D56] leading-snug line-clamp-2 min-h-[1.85rem] sm:min-h-[2.35rem]">
            {product.description}
          </p>
        </div>

        <div className="flex items-center justify-between gap-1 pt-1.5 border-t border-[#141A16]/8">
          <span className="text-[13.5px] sm:text-base font-extrabold tabular-nums text-[#0E5A36] whitespace-nowrap">
            {formatEuro(product.price)}
          </span>

          {quantityInCart > 0 ? (
            <div className="flex items-center gap-0.5 sm:gap-1 bg-[#0E5A36] text-white rounded-lg p-0.5">
              <button
                type="button"
                onClick={() => onDecrement(product.id)}
                aria-label={`Remover um ${product.name}`}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-md flex items-center justify-center hover:bg-white/15 active:scale-95 transition-transform focus-visible:outline-2 focus-visible:outline-[#F2B705]"
              >
                <Minus className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </button>
              <span className="min-w-[1rem] sm:min-w-[1.25rem] text-center text-[11px] sm:text-xs font-bold tabular-nums">
                {quantityInCart}
              </span>
              <button
                type="button"
                onClick={() => onAdd(product)}
                aria-label={`Adicionar mais um ${product.name}`}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-md bg-[#F2B705] text-[#141A16] flex items-center justify-center hover:bg-[#DDA600] active:scale-95 transition-transform focus-visible:outline-2 focus-visible:outline-white"
              >
                <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[2.5]" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onAdd(product)}
              aria-label={`Adicionar ${product.name} ao carrinho`}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-[#F2B705] text-[#141A16] flex items-center justify-center hover:bg-[#DDA600] active:scale-95 transition-all shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E5A36]"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
