import { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import {
  ACAI_FRUITS,
  ACAI_SIZES,
  ACAI_TOPPINGS,
  BRAND_IMAGES,
} from '../data/menuData';
import type { AcaiSizeOption, Product } from '../types/menu';
import { formatEuro } from '../utils/formatters';
import { HorizontalCategoryRail } from './HorizontalCategoryRail';

interface AcaiSectionProps {
  onAddCustomAcai: (
    size: AcaiSizeOption,
    fruits: string[],
    toppings: string[]
  ) => void;
  getQuantity: (productId: string) => number;
  onAddQuickSize: (product: Product) => void;
  onDecrementQuickSize: (productId: string) => void;
}

export function AcaiSection({
  onAddCustomAcai,
  getQuantity,
  onAddQuickSize,
  onDecrementQuickSize,
}: AcaiSectionProps) {
  const [selectedSizeId, setSelectedSizeId] = useState<string>(ACAI_SIZES[1].id);
  const [selectedFruits, setSelectedFruits] = useState<string[]>(['Banana']);
  const [selectedToppings, setSelectedToppings] = useState<string[]>([
    'Leite condensado',
    'Granola',
  ]);
  const [justAdded, setJustAdded] = useState(false);

  const selectedSize =
    ACAI_SIZES.find((s) => s.id === selectedSizeId) || ACAI_SIZES[0];

  const toggleItem = (
    item: string,
    list: string[],
    setter: (next: string[]) => void
  ) => {
    if (list.includes(item)) {
      setter(list.filter((entry) => entry !== item));
    } else {
      setter([...list, item]);
    }
  };

  const handleAddConfigured = () => {
    onAddCustomAcai(selectedSize, selectedFruits, selectedToppings);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <section
      id="acai"
      className="py-5 sm:py-12 bg-gradient-to-br from-[#35114E] via-[#4A1C6B] to-[#0E5A36] text-white"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-5 sm:space-y-8">
        {/* Top showcase & interactive customizer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-7 items-stretch">
          <div className="lg:col-span-5 min-w-0 flex flex-col justify-between gap-3 sm:gap-5">
            <div className="space-y-1 sm:space-y-2.5">
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#F2B705]">
                Açaí no Copo ou Taça
              </p>
              <h2 className="font-display text-xl sm:text-4xl font-extrabold tracking-tight text-white [text-wrap:balance]">
                Monte o seu Açaí ao seu gosto
              </h2>
              <p className="text-purple-100/90 text-xs sm:text-[15px] leading-snug sm:leading-relaxed max-w-lg">
                Escolha o tamanho ideal, selecione as frutas frescas e adicione os
                complementos preferidos antes de colocar no carrinho.
              </p>
            </div>

            <div className="rounded-xl sm:rounded-2xl overflow-hidden border border-white/15 bg-black/20 h-[136px] sm:h-auto sm:aspect-[4/3]">
              <img
                src={BRAND_IMAGES.acaiBowl}
                alt="Taça de Açaí Caseirinho 24 com banana, ananás, granola e leite condensado"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 min-w-0 bg-white text-[#141A16] rounded-xl sm:rounded-2xl p-3 sm:p-6 shadow-xl flex flex-col justify-between gap-3 sm:gap-4">
            <div className="space-y-3 sm:space-y-4">
              {/* Step 1: Tamanhos */}
              <div>
                <h3 className="font-display text-sm sm:text-lg font-bold text-[#35114E] mb-1.5">
                  1. Escolha o Tamanho
                </h3>
                <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5">
                  {ACAI_SIZES.map((size) => {
                    const active = size.id === selectedSizeId;
                    return (
                      <button
                        key={size.id}
                        type="button"
                        onClick={() => setSelectedSizeId(size.id)}
                        className={`text-center sm:text-left p-2 sm:p-3.5 rounded-xl border-2 transition-all min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A1C6B] ${
                          active
                            ? 'border-[#4A1C6B] bg-[#4A1C6B]/[0.06]'
                            : 'border-[#141A16]/12 bg-[#FAF9F6] hover:border-[#4A1C6B]/40'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2">
                          <span className="font-display font-bold text-xs sm:text-base text-[#141A16]">
                            {size.label}
                          </span>
                          <span className="text-xs sm:text-base font-extrabold tabular-nums text-[#0E5A36]">
                            {formatEuro(size.price)}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Frutas */}
              <div>
                <h3 className="font-display text-sm sm:text-lg font-bold text-[#35114E] mb-1.5">
                  2. Frutas
                </h3>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {ACAI_FRUITS.map((fruit) => {
                    const checked = selectedFruits.includes(fruit);
                    return (
                      <button
                        key={fruit}
                        type="button"
                        onClick={() =>
                          toggleItem(fruit, selectedFruits, setSelectedFruits)
                        }
                        aria-pressed={checked}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 min-h-[36px] sm:min-h-[40px] rounded-lg sm:rounded-xl border text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A1C6B] ${
                          checked
                            ? 'bg-[#0E5A36] border-[#0E5A36] text-white'
                            : 'bg-[#FAF9F6] border-[#141A16]/15 text-[#141A16] hover:border-[#0E5A36]'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5 text-[#F2B705]" />}
                        <span>{fruit}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Complementos */}
              <div>
                <h3 className="font-display text-sm sm:text-lg font-bold text-[#35114E] mb-1.5">
                  3. Complementos
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2">
                  {ACAI_TOPPINGS.map((topping) => {
                    const checked = selectedToppings.includes(topping);
                    return (
                      <button
                        key={topping}
                        type="button"
                        onClick={() =>
                          toggleItem(
                            topping,
                            selectedToppings,
                            setSelectedToppings
                          )
                        }
                        aria-pressed={checked}
                        className={`inline-flex items-center justify-center gap-1 px-2 py-1.5 sm:py-2 min-h-[36px] sm:min-h-[40px] rounded-lg sm:rounded-xl border text-[11px] sm:text-sm font-semibold transition-all text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A1C6B] ${
                          checked
                            ? 'bg-[#4A1C6B] border-[#4A1C6B] text-white'
                            : 'bg-[#FAF9F6] border-[#141A16]/15 text-[#141A16] hover:border-[#4A1C6B]'
                        }`}
                      >
                        {checked && <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#F2B705] shrink-0" />}
                        <span className="truncate">{topping}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-2.5 border-t border-[#141A16]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex items-baseline justify-between sm:block">
                <p className="text-xs font-medium text-[#525D56]">
                  Açaí {selectedSize.label}
                </p>
                <p className="text-lg sm:text-2xl font-extrabold tabular-nums text-[#0E5A36]">
                  {formatEuro(selectedSize.price)}
                </p>
              </div>

              <button
                type="button"
                onClick={handleAddConfigured}
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] sm:min-h-[46px] rounded-xl font-bold text-xs sm:text-sm transition-all active:scale-[0.98] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A1C6B] ${
                  justAdded
                    ? 'bg-[#0E5A36] text-white'
                    : 'bg-[#F2B705] text-[#141A16] hover:bg-[#DDA600]'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    Adicionado ao Carrinho
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 stroke-[2.5]" />
                    Adicionar Açaí ao Carrinho
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal rail of Açaí sizes */}
        <HorizontalCategoryRail
          title="Tamanhos de Açaí"
          subtitle="Deslize para comparar os tamanhos ou escolha rapidamente."
          variant="acai"
        >
          {ACAI_SIZES.map((size) => {
            const quickProduct: Product = {
              id: size.id,
              name: `Açaí ${size.label}`,
              description: size.description,
              price: size.price,
              category: 'acai',
              image: size.image,
            };
            const qty = getQuantity(size.id);
            return (
              <article
                key={size.id}
                className="snap-start shrink-0 w-[156px] sm:w-[258px] bg-white text-[#141A16] rounded-xl sm:rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[6/5] w-full overflow-hidden bg-[#35114E]/10">
                  <img
                    src={size.image}
                    alt={`Açaí ${size.label}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-2.5 sm:p-3.5 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <h4 className="font-display text-[13px] sm:text-[16px] font-bold text-[#35114E]">
                      Açaí {size.label}
                    </h4>
                    <p className="text-[11px] sm:text-[13px] text-[#525D56] leading-snug mt-0.5 line-clamp-2">
                      {size.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-1.5 border-t border-[#141A16]/8">
                    <span className="text-[13.5px] sm:text-base font-extrabold tabular-nums text-[#0E5A36]">
                      {formatEuro(size.price)}
                    </span>
                    <div className="flex items-center gap-1">
                      {qty > 0 && (
                        <button
                          type="button"
                          onClick={() => onDecrementQuickSize(size.id)}
                          aria-label={`Remover Açaí ${size.label}`}
                          className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg border border-[#141A16]/15 text-xs sm:text-sm font-bold hover:bg-[#FAF9F6]"
                        >
                          -
                        </button>
                      )}
                      {qty > 0 && (
                        <span className="text-xs font-bold tabular-nums min-w-[1rem] text-center">
                          {qty}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => onAddQuickSize(quickProduct)}
                        aria-label={`Adicionar Açaí ${size.label} ao carrinho`}
                        className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-[#F2B705] text-[#141A16] flex items-center justify-center hover:bg-[#DDA600] active:scale-95 transition-all"
                      >
                        <Plus className="w-4 h-4 stroke-[2.5]" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </HorizontalCategoryRail>
      </div>
    </section>
  );
}
