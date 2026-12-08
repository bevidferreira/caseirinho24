import { useEffect, useState } from 'react';
import {
  ArrowDown,
  Menu,
  MessageCircle,
  Phone,
  ShoppingCart,
  X,
} from 'lucide-react';
import {
  BRAND_IMAGES,
  CAFE_PRODUCTS,
  CERVEJAS_PRODUCTS,
  LANCHES_NOTE,
  LANCHES_PRODUCTS,
  PASTEIS_NOTE,
  PASTEIS_PRODUCTS,
  REFRIGERANTES_PRODUCTS,
  RESTAURANT_INFO,
} from './data/menuData';
import type {
  AcaiSizeOption,
  CartItem,
  CustomerInfo,
  DrinkSubcategoryId,
  Product,
} from './types/menu';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  formatEuro,
} from './utils/formatters';
import { BrandLogo } from './components/BrandLogo';
import { HorizontalCategoryRail } from './components/HorizontalCategoryRail';
import { ProductCard } from './components/ProductCard';
import { PizzaSection } from './components/PizzaSection';
import { AcaiSection } from './components/AcaiSection';
import { CartOrderPanel } from './components/CartOrderPanel';
import { CartDrawer } from './components/CartDrawer';

const CART_STORAGE_KEY = 'caseirinho24_cart_v1';
const CUSTOMER_STORAGE_KEY = 'caseirinho24_customer_v1';

const NAV_LINKS = [
  { href: '#inicio', label: 'Início' },
  { href: '#lanches', label: 'Lanches' },
  { href: '#pasteis', label: 'Pastéis' },
  { href: '#pizzas', label: 'Pizzas' },
  { href: '#bebidas', label: 'Bebidas' },
  { href: '#acai', label: 'Açaí' },
  { href: '#contactos', label: 'Contactos' },
];

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter(
            (item): item is CartItem =>
              Boolean(item) &&
              typeof item === 'object' &&
              typeof item.cartItemId === 'string' &&
              typeof item.productId === 'string' &&
              typeof item.name === 'string' &&
              typeof item.unitPrice === 'number' &&
              Number.isFinite(item.unitPrice) &&
              typeof item.quantity === 'number' &&
              Number.isFinite(item.quantity) &&
              item.quantity > 0
          );
        }
      }
    } catch {
      // Ignore storage access errors
    }
    return [];
  });

  const [customer, setCustomer] = useState<CustomerInfo>(() => {
    try {
      const saved = localStorage.getItem(CUSTOMER_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          return {
            name: typeof parsed.name === 'string' ? parsed.name : '',
            notes: typeof parsed.notes === 'string' ? parsed.notes : '',
          };
        }
      }
    } catch {
      // Ignore storage access errors
    }
    return { name: '', notes: '' };
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [drinkFilter, setDrinkFilter] = useState<'all' | DrinkSubcategoryId>(
    'all'
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(customer));
    } catch {
      // Ignore storage quota errors
    }
  }, [customer]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 1800);
  };

  const addStandardProduct = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartItemId === product.id);
      if (existing) {
        return prev.map((item) =>
          item.cartItemId === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          cartItemId: product.id,
          productId: product.id,
          name: product.name,
          unitPrice: product.price,
          quantity: 1,
          category: product.category,
        },
      ];
    });
    showToast(`${product.name} adicionado`);
  };

  const decrementStandardProduct = (productId: string) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartItemId === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const addCustomAcai = (
    size: AcaiSizeOption,
    fruits: string[],
    toppings: string[]
  ) => {
    const fruitLabel = fruits.length > 0 ? fruits.join(', ') : 'Sem fruta';
    const toppingsLabel =
      toppings.length > 0 ? toppings.join(', ') : 'Sem complementos';
    const details = `Frutas: ${fruitLabel} | Complementos: ${toppingsLabel}`;
    const customId = `${size.id}::${[...fruits].sort().join(',')}::${[
      ...toppings,
    ]
      .sort()
      .join(',')}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartItemId === customId);
      if (existing) {
        return prev.map((item) =>
          item.cartItemId === customId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          cartItemId: customId,
          productId: size.id,
          name: `Açaí ${size.label}`,
          unitPrice: size.price,
          quantity: 1,
          category: 'acai',
          details,
        },
      ];
    });
    showToast(`Açaí ${size.label} adicionado`);
  };

  const incrementCartItem = (cartItemId: string) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decrementCartItem = (cartItemId: string) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeCartItem = (cartItemId: string) => {
    setCartItems((prev) =>
      prev.filter((item) => item.cartItemId !== cartItemId)
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getProductQuantity = (productId: string): number => {
    const found = cartItems.find((item) => item.cartItemId === productId);
    return found ? found.quantity : 0;
  };

  const totalItemsCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const floatingWhatsAppUrl =
    cartItems.length > 0
      ? buildWhatsAppUrl(buildWhatsAppOrderMessage(cartItems, customer))
      : buildWhatsAppUrl(
          `Olá, ${RESTAURANT_INFO.name}! Gostaria de fazer uma encomenda.`
        );

  return (
    <div className="min-h-dvh w-full flex flex-col bg-[#FAF9F6] text-[#141A16] overflow-x-clip">
      {/* Sticky Single-Row Header */}
      <header className="sticky top-0 z-40 w-full bg-[#0E5A36] text-white border-b border-white/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-13 sm:h-16 flex items-center justify-between gap-2 sm:gap-6">
          {/* Brand Zone */}
          <a
            href="#inicio"
            className="flex items-center gap-2 sm:gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705] rounded-lg"
          >
            <BrandLogo size="sm" className="w-8 h-8 sm:w-9 sm:h-9" />
            <span className="font-display text-base sm:text-xl font-extrabold tracking-tight text-white">
              {RESTAURANT_INFO.name}
            </span>
          </a>

          {/* Navigation Links (Desktop) */}
          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-white/90"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#F2B705] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#F2B705]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Primary Action Zone */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Abrir carrinho com ${totalItemsCount} artigos`}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2 min-h-[38px] sm:min-h-[44px] rounded-lg sm:rounded-xl bg-[#F2B705] hover:bg-[#DDA600] text-[#141A16] font-bold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ShoppingCart className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Encomendar</span>
              <span className="inline-flex items-center justify-center min-w-[1.25rem] h-5 sm:h-6 px-1.5 rounded-md bg-[#0E5A36] text-white text-[11px] sm:text-xs font-extrabold tabular-nums">
                {totalItemsCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={isMobileMenuOpen}
              className="lg:hidden w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {isMobileMenuOpen && (
          <nav
            aria-label="Navegação móvel"
            className="lg:hidden bg-[#093E24] border-t border-white/10 px-3 py-2 grid grid-cols-2 gap-1.5"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-3 py-2 min-h-[38px] flex items-center rounded-lg text-xs font-semibold text-white/95 hover:bg-white/10 hover:text-[#F2B705] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#carrinho"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-3 py-2 min-h-[38px] flex items-center rounded-lg text-xs font-semibold text-[#F2B705] hover:bg-white/10 transition-colors"
            >
              Carrinho ({totalItemsCount})
            </a>
          </nav>
        )}
      </header>

      <main className="flex-1 w-full min-w-0">
        {/* Hero / Início Section */}
        <section
          id="inicio"
          className="relative bg-[#0E5A36] text-white overflow-x-clip"
        >
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3.5 sm:py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-6 min-w-0 order-2 lg:order-1 flex flex-col justify-center space-y-2 sm:space-y-5">
                <p className="text-[11.5px] sm:text-base font-semibold text-[#F2B705] tracking-wide">
                  {RESTAURANT_INFO.slogan}
                </p>

                <h1 className="font-display text-[1.4rem] leading-[1.12] sm:text-5xl lg:text-[3.25rem] font-extrabold sm:leading-[1.08] tracking-tight text-white [text-wrap:balance]">
                  Os teus sabores favoritos estão aqui!
                </h1>

                <p className="text-xs sm:text-lg text-white/90 leading-snug sm:leading-relaxed max-w-xl">
                  Escolhe, adiciona ao carrinho e faz a tua encomenda
                  diretamente pelo WhatsApp.
                </p>

                <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-0.5">
                  <a
                    href="#lanches"
                    className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2 sm:py-3 min-h-[38px] sm:min-h-[46px] rounded-lg sm:rounded-xl bg-[#F2B705] hover:bg-[#DDA600] text-[#141A16] font-extrabold text-xs sm:text-base transition-all active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Ver cardápio</span>
                    <ArrowDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </a>

                  {totalItemsCount > 0 && (
                    <button
                      type="button"
                      onClick={() => setIsCartOpen(true)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-5 py-2 sm:py-3 min-h-[38px] sm:min-h-[46px] rounded-lg sm:rounded-xl border border-white/30 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-base transition-colors whitespace-nowrap shrink-0"
                    >
                      <ShoppingCart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F2B705]" />
                      <span>
                        {totalItemsCount} · {formatEuro(totalAmount)}
                      </span>
                    </button>
                  )}
                </div>
              </div>

              <div className="lg:col-span-6 min-w-0 order-1 lg:order-2">
                <div className="relative h-[142px] sm:h-[300px] lg:h-full lg:min-h-[380px] rounded-xl sm:rounded-2xl overflow-hidden border border-white/15 shadow-xl bg-[#093E24]">
                  <img
                    src={BRAND_IMAGES.heroBurger}
                    alt="Hambúrguer artesanal Caseirinho 24 com queijo derretido, bacon e batata palha"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-2 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-center justify-between text-white">
                    <span className="text-[11px] sm:text-sm font-medium text-white/95 truncate pr-2">
                      Lanches feitos na hora · Batata palha
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold tabular-nums text-[#F2B705] shrink-0">
                      Desde 4,50 €
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Category Shortcuts Bar */}
          <div className="bg-[#093E24] border-t border-white/10">
            <div
              style={{ touchAction: 'pan-x pan-y' }}
              className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 sm:py-2.5 flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar"
            >
              <a
                href="#lanches"
                className="px-2.5 sm:px-3.5 py-1.5 min-h-[32px] sm:min-h-[36px] flex items-center rounded-lg bg-white/10 hover:bg-[#F2B705] hover:text-[#141A16] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                Lanches
              </a>
              <a
                href="#pasteis"
                className="px-2.5 sm:px-3.5 py-1.5 min-h-[32px] sm:min-h-[36px] flex items-center rounded-lg bg-white/10 hover:bg-[#F2B705] hover:text-[#141A16] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                Pastéis
              </a>
              <a
                href="#pizzas"
                className="px-2.5 sm:px-3.5 py-1.5 min-h-[32px] sm:min-h-[36px] flex items-center rounded-lg bg-white/10 hover:bg-[#F2B705] hover:text-[#141A16] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                Pizzas
              </a>
              <a
                href="#bebidas"
                className="px-2.5 sm:px-3.5 py-1.5 min-h-[32px] sm:min-h-[36px] flex items-center rounded-lg bg-white/10 hover:bg-[#F2B705] hover:text-[#141A16] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                Bebidas
              </a>
              <a
                href="#acai"
                className="px-2.5 sm:px-3.5 py-1.5 min-h-[32px] sm:min-h-[36px] flex items-center rounded-lg bg-[#4A1C6B] hover:bg-[#F2B705] hover:text-[#141A16] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                Açaí
              </a>
              <a
                href="#carrinho"
                className="px-2.5 sm:px-3.5 py-1.5 min-h-[32px] sm:min-h-[36px] flex items-center rounded-lg bg-white/10 hover:bg-[#F2B705] hover:text-[#141A16] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                Carrinho
              </a>
            </div>
          </div>
        </section>

        {/* CATEGORIA 1 — LANCHES */}
        <section id="lanches" className="py-4 sm:py-10">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <HorizontalCategoryRail
              title="Lanches"
              subtitle="Hambúrgueres generosos preparados na hora. Deslize para escolher o seu favorito."
              note={LANCHES_NOTE}
            >
              {LANCHES_PRODUCTS.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  quantityInCart={getProductQuantity(product.id)}
                  onAdd={addStandardProduct}
                  onDecrement={decrementStandardProduct}
                />
              ))}
            </HorizontalCategoryRail>
          </div>
        </section>

        {/* CATEGORIA 2 — PASTÉIS */}
        <section
          id="pasteis"
          className="py-4 sm:py-10 border-t border-[#141A16]/8 bg-white/50"
        >
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <HorizontalCategoryRail
              title="Pastéis"
              subtitle="Massa fina, sequinha e crocante frita na hora."
              note={PASTEIS_NOTE}
            >
              {PASTEIS_PRODUCTS.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  quantityInCart={getProductQuantity(product.id)}
                  onAdd={addStandardProduct}
                  onDecrement={decrementStandardProduct}
                />
              ))}
            </HorizontalCategoryRail>
          </div>
        </section>

        {/* CATEGORIA 3 — PIZZAS */}
        <PizzaSection
          getQuantity={getProductQuantity}
          onAddProduct={addStandardProduct}
          onDecrementProduct={decrementStandardProduct}
        />

        {/* CATEGORIA 4 — BEBIDAS */}
        <section
          id="bebidas"
          className="py-4 sm:py-10 border-t border-[#141A16]/8 bg-white/50"
        >
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-4 sm:space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-2.5">
              <div className="space-y-0.5">
                <h2 className="font-display text-lg sm:text-3xl font-extrabold tracking-tight text-[#141A16]">
                  Bebidas
                </h2>
                <p className="text-xs sm:text-base text-[#4B554E]">
                  Cafés aromáticos, cervejas bem geladas e refrigerantes para
                  acompanhar o seu pedido.
                </p>
              </div>

              {/* Interactive Subcategory Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filtrar bebidas"
                style={{ touchAction: 'pan-x pan-y' }}
                className="inline-flex items-center gap-1 p-1 bg-[#141A16]/[0.06] rounded-xl overflow-x-auto no-scrollbar max-w-full"
              >
                {(
                  [
                    { id: 'all', label: 'Todas' },
                    { id: 'cafe', label: 'Café' },
                    { id: 'cervejas', label: 'Cervejas' },
                    { id: 'refrigerantes', label: 'Refrigerantes' },
                  ] as const
                ).map((tab) => {
                  const active = drinkFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setDrinkFilter(tab.id)}
                      className={`px-2.5 py-1.5 sm:px-3.5 sm:py-2 min-h-[32px] sm:min-h-[38px] rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#0E5A36] text-white shadow-xs'
                          : 'text-[#141A16] hover:bg-white/70'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {(drinkFilter === 'all' || drinkFilter === 'cafe') && (
              <HorizontalCategoryRail title="Café" variant="compact">
                {CAFE_PRODUCTS.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    quantityInCart={getProductQuantity(product.id)}
                    onAdd={addStandardProduct}
                    onDecrement={decrementStandardProduct}
                  />
                ))}
              </HorizontalCategoryRail>
            )}

            {(drinkFilter === 'all' || drinkFilter === 'cervejas') && (
              <HorizontalCategoryRail title="Cervejas" variant="compact">
                {CERVEJAS_PRODUCTS.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    quantityInCart={getProductQuantity(product.id)}
                    onAdd={addStandardProduct}
                    onDecrement={decrementStandardProduct}
                  />
                ))}
              </HorizontalCategoryRail>
            )}

            {(drinkFilter === 'all' || drinkFilter === 'refrigerantes') && (
              <HorizontalCategoryRail
                title="Refrigerantes e Outras Bebidas"
                variant="compact"
              >
                {REFRIGERANTES_PRODUCTS.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    quantityInCart={getProductQuantity(product.id)}
                    onAdd={addStandardProduct}
                    onDecrement={decrementStandardProduct}
                  />
                ))}
              </HorizontalCategoryRail>
            )}
          </div>
        </section>

        {/* CATEGORIA 5 — AÇAÍ */}
        <AcaiSection
          onAddCustomAcai={addCustomAcai}
          getQuantity={getProductQuantity}
          onAddQuickSize={addStandardProduct}
          onDecrementQuickSize={decrementStandardProduct}
        />

        {/* CARRINHO DE COMPRAS */}
        <section
          id="carrinho"
          className="py-4 sm:py-10 border-t border-[#141A16]/10"
        >
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-3 sm:space-y-5">
            <div className="space-y-0.5">
              <h2 className="font-display text-lg sm:text-3xl font-extrabold tracking-tight text-[#141A16]">
                Carrinho de Compras
              </h2>
              <p className="text-xs sm:text-base text-[#4B554E]">
                Reveja os artigos escolhidos, ajuste quantidades e envie a
                encomenda num instante pelo WhatsApp.
              </p>
            </div>

            <CartOrderPanel
              items={cartItems}
              customer={customer}
              onUpdateCustomer={setCustomer}
              onIncrement={incrementCartItem}
              onDecrement={decrementCartItem}
              onRemove={removeCartItem}
              onClearCart={clearCart}
            />
          </div>
        </section>

        {/* CONTACTOS */}
        <section
          id="contactos"
          className="py-5 sm:py-12 bg-[#141A16] text-white"
        >
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-8 items-center">
              <div className="md:col-span-7 min-w-0 space-y-1.5 sm:space-y-2.5">
                <p className="text-xs sm:text-sm font-semibold text-[#F2B705]">
                  Atendimento Direto
                </p>
                <h2 className="font-display text-xl sm:text-3xl font-extrabold tracking-tight text-white">
                  Fale com o {RESTAURANT_INFO.name}
                </h2>
                <p className="text-white/80 text-xs sm:text-base leading-snug sm:leading-relaxed max-w-xl">
                  {RESTAURANT_INFO.slogan} Faça o seu pedido online ou tire
                  qualquer dúvida diretamente através do nosso WhatsApp oficial.
                </p>
              </div>

              <div className="md:col-span-5 min-w-0 bg-white/5 border border-white/12 rounded-xl sm:rounded-2xl p-3 sm:p-5 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-[#0E5A36] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-[#F2B705]" />
                  </div>
                  <div>
                    <p className="text-[11px] sm:text-xs text-white/70">
                      WhatsApp Oficial
                    </p>
                    <p className="text-sm sm:text-lg font-extrabold tabular-nums text-white">
                      {RESTAURANT_INFO.whatsappDisplay}
                    </p>
                  </div>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Olá, ${RESTAURANT_INFO.name}! Gostaria de falar convosco.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[40px] sm:min-h-[44px] px-4 py-2 rounded-xl bg-[#F2B705] hover:bg-[#DDA600] text-[#141A16] font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#0E5A36]" />
                  <span>Enviar Mensagem no WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#0B100D] text-white/80 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 sm:gap-5 pr-16 md:pr-8">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <BrandLogo size="sm" />
            <div>
              <p className="font-display font-bold text-white text-sm sm:text-base">
                {RESTAURANT_INFO.name}
              </p>
              <p className="text-[11px] sm:text-xs text-white/65">
                WhatsApp: {RESTAURANT_INFO.whatsappDisplay}
              </p>
            </div>
          </div>

          <nav
            aria-label="Categorias no rodapé"
            className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs sm:text-sm"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#F2B705] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="text-[11px] sm:text-xs text-white/55">
            © {new Date().getFullYear()} {RESTAURANT_INFO.name}.
          </p>
        </div>
      </footer>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        customer={customer}
        onUpdateCustomer={setCustomer}
        onIncrement={incrementCartItem}
        onDecrement={decrementCartItem}
        onRemove={removeCartItem}
        onClearCart={clearCart}
      />

      {/* Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 left-3 right-3 sm:left-auto sm:right-6 z-40 bg-[#141A16] text-white px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl shadow-lg border border-white/10 text-xs sm:text-sm font-medium flex items-center justify-between gap-3 sm:max-w-sm"
        >
          <span className="truncate">{toastMessage}</span>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="text-[#F2B705] font-bold hover:underline whitespace-nowrap shrink-0"
          >
            Ver carrinho
          </button>
        </div>
      )}

      {/* Floating WhatsApp Button */}
      <a
        href={floatingWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir WhatsApp do Caseirinho 24"
        className="fixed bottom-3 right-3 sm:bottom-6 sm:right-6 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-[#0E5A36] hover:bg-[#093E24] text-white border-2 border-[#F2B705] shadow-xl flex items-center justify-center transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
      >
        <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-[#F2B705]" />
      </a>
    </div>
  );
}
