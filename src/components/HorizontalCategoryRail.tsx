import { useRef, useState, useEffect, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HorizontalCategoryRailProps {
  id?: string;
  title: string;
  subtitle?: string;
  note?: string;
  variant?: 'default' | 'acai' | 'compact';
  children: ReactNode;
}

export function HorizontalCategoryRail({
  id,
  title,
  subtitle,
  note,
  variant = 'default',
  children,
}: HorizontalCategoryRailProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    updateScrollButtons();
    const handleResize = () => updateScrollButtons();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const scrollByAmount = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(220, Math.floor(el.clientWidth * 0.78));
    el.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  const isAcai = variant === 'acai';
  const isCompact = variant === 'compact';

  return (
    <div id={id} className="scroll-mt-16 w-full min-w-0">
      <div className="flex items-end justify-between gap-2 mb-2.5 sm:mb-4">
        <div className="space-y-0.5 max-w-2xl min-w-0">
          <h3
            className={`font-display font-bold tracking-tight ${
              isCompact
                ? 'text-base sm:text-2xl'
                : 'text-lg sm:text-3xl'
            } ${isAcai ? 'text-white' : 'text-[#141A16]'}`}
          >
            {title}
          </h3>
          {subtitle && (
            <p
              className={`text-xs sm:text-[15px] leading-snug sm:leading-relaxed ${
                isAcai ? 'text-purple-100/85' : 'text-[#4B554E]'
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => scrollByAmount('left')}
            disabled={!canScrollLeft}
            aria-label={`Deslizar ${title} para a esquerda`}
            className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center border transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705] ${
              isAcai
                ? 'border-white/25 bg-white/10 text-white hover:bg-white/20 disabled:opacity-35 disabled:cursor-not-allowed'
                : 'border-[#141A16]/12 bg-white text-[#141A16] hover:border-[#0E5A36] hover:text-[#0E5A36] disabled:opacity-35 disabled:cursor-not-allowed'
            }`}
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount('right')}
            disabled={!canScrollRight}
            aria-label={`Deslizar ${title} para a direita`}
            className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center border transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705] ${
              isAcai
                ? 'border-white/25 bg-white/10 text-white hover:bg-white/20 disabled:opacity-35 disabled:cursor-not-allowed'
                : 'border-[#141A16]/12 bg-white text-[#141A16] hover:border-[#0E5A36] hover:text-[#0E5A36] disabled:opacity-35 disabled:cursor-not-allowed'
            }`}
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>

      {note && (
        <div
          className={`mb-2.5 sm:mb-4 rounded-lg sm:rounded-xl px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-sm leading-snug border ${
            isAcai
              ? 'bg-white/10 border-white/15 text-purple-50'
              : 'bg-[#0E5A36]/[0.06] border-[#0E5A36]/15 text-[#0E5A36]'
          }`}
        >
          <span className="font-semibold">Nota: </span>
          {note}
        </div>
      )}

      <div
        ref={scrollRef}
        onScroll={updateScrollButtons}
        style={{ touchAction: 'pan-x pan-y' }}
        className="w-full flex gap-2.5 sm:gap-4 overflow-x-auto snap-x snap-proximity no-scrollbar pb-0.5"
      >
        {children}
      </div>
    </div>
  );
}
