import heroBurgerImg from '../assets/images/hero_caseirinho_burger_1796669251256.jpg';
import xSaladaImg from '../assets/images/food_lanches_burger_1796669251937.jpg';
import xFrangoImg from '../assets/images/food_lanche_frango_bacon_1796669769401.jpg';
import xBurguerImg from '../assets/images/items/x-burguer.jpg';
import xEggImg from '../assets/images/items/x-egg.jpg';
import xBaconImg from '../assets/images/items/x-bacon.jpg';

import pastelCarneImg from '../assets/images/items/pastel-carne.jpg';
import pastelCarneQueijoImg from '../assets/images/food_pasteis_golden_1796669251604.jpg';
import pastelFrangoQueijoImg from '../assets/images/items/pastel-frango-queijo.jpg';
import pastelPizzaImg from '../assets/images/items/pastel-pizza.jpg';
import pastelQueijoImg from '../assets/images/items/pastel-queijo.jpg';

import pizzaTradicionalImg from '../assets/images/items/pizza-tradicional.jpg';
import pizzaEspecialImg from '../assets/images/items/pizza-especial.jpg';
import pizzaCombosImg from '../assets/images/items/pizza-combos.jpg';

import cafeExpressoImg from '../assets/images/items/cafe-expresso.jpg';
import cafeNormalImg from '../assets/images/items/cafe-normal.jpg';
import galaoImg from '../assets/images/items/galao.jpg';

import antarcticaOriginalImg from '../assets/images/items/antarctica-original.jpg';
import brahmaImg from '../assets/images/items/brahma.jpg';
import heinekenImg from '../assets/images/items/heineken.jpg';
import itaipavaImg from '../assets/images/items/itaipava.jpg';
import skolImg from '../assets/images/items/skol.jpg';
import skolBeatsImg from '../assets/images/items/skol-beats.jpg';
import superBockMiniImg from '../assets/images/items/super-bock-mini.jpg';
import superBockStoutImg from '../assets/images/items/super-bock-stout.jpg';
import caracuImg from '../assets/images/items/caracu.jpg';
import somersbyImg from '../assets/images/items/somersby.jpg';
import finoSuperBockImg from '../assets/images/items/fino-super-bock.jpg';

import aguaSemGasImg from '../assets/images/items/agua-sem-gas.jpg';
import antarcticaLataImg from '../assets/images/items/antarctica-lata.jpg';
import cocaColaLataImg from '../assets/images/items/coca-cola-lata.jpg';
import cocaColaZeroLataImg from '../assets/images/items/coca-cola-zero-lata.jpg';
import fantaLaranjaLataImg from '../assets/images/items/fanta-laranja-lata.jpg';
import spriteLataImg from '../assets/images/items/sprite-lata.jpg';
import aguaDasPedrasImg from '../assets/images/items/agua-das-pedras.jpg';
import chispaLimao2lImg from '../assets/images/items/chispa-limao-2l.jpg';
import cocaCola15lImg from '../assets/images/items/coca-cola-15l.jpg';
import fantaLaranja15lImg from '../assets/images/items/fanta-laranja-15l.jpg';
import compalImg from '../assets/images/items/compal.jpg';
import energeticoImg from '../assets/images/items/energetico.jpg';

import acaiPequenoImg from '../assets/images/items/acai-pequeno.jpg';
import acaiMedioImg from '../assets/images/items/acai-medio.jpg';
import acaiGrandeImg from '../assets/images/food_acai_bowl_1796669252274.jpg';

import type { AcaiSizeOption, PizzaItem, Product } from '../types/menu';

export const RESTAURANT_INFO = {
  name: 'Caseirinho 24',
  slogan: 'O sabor que torna cada momento especial!',
  whatsappDisplay: '+351 928 350 262',
  whatsappNumber: '351928350262',
  currency: 'EUR',
};

export const BRAND_IMAGES = {
  heroBurger: heroBurgerImg,
  acaiBowl: acaiGrandeImg,
};

export const LANCHES_NOTE =
  'Todos os lanches acompanham ketchup, maionese e batata palha. Não acrescentamos ingredientes adicionais.';

export const LANCHES_PRODUCTS: Product[] = [
  {
    id: 'lanche-x-salada',
    name: 'X-Salada',
    description: 'Hambúrguer, queijo, alface, tomate e milho.',
    price: 4.5,
    category: 'lanches',
    image: xSaladaImg,
  },
  {
    id: 'lanche-x-burguer',
    name: 'X-Burguer',
    description: 'Hambúrguer, queijo, alface, fiambre e tomate.',
    price: 5.0,
    category: 'lanches',
    image: xBurguerImg,
  },
  {
    id: 'lanche-x-egg',
    name: 'X-Egg',
    description: 'Hambúrguer, queijo, alface, ovo e fiambre.',
    price: 5.5,
    category: 'lanches',
    image: xEggImg,
  },
  {
    id: 'lanche-x-bacon',
    name: 'X-Bacon',
    description: 'Hambúrguer, queijo, alface, bacon, ovo e fiambre.',
    price: 6.0,
    category: 'lanches',
    image: xBaconImg,
  },
  {
    id: 'lanche-x-frango',
    name: 'X-Frango',
    description: 'Frango, queijo, alface, bacon, fiambre e milho.',
    price: 6.0,
    category: 'lanches',
    image: xFrangoImg,
  },
  {
    id: 'lanche-x-tudo',
    name: 'X-Tudo',
    description:
      'Hambúrguer, frango, milho, queijo, alface, bacon, ovo, tomate e fiambre.',
    price: 7.0,
    category: 'lanches',
    image: heroBurgerImg,
  },
];

export const PASTEIS_NOTE = 'Consultar os sabores disponíveis no dia.';

export const PASTEIS_PRODUCTS: Product[] = [
  {
    id: 'pastel-carne',
    name: 'Pastel de Carne',
    description: 'Massa dourada e crocante com recheio de carne temperada.',
    price: 5.0,
    category: 'pasteis',
    image: pastelCarneImg,
  },
  {
    id: 'pastel-carne-queijo',
    name: 'Pastel de Carne com Queijo',
    description: 'Recheio suculento de carne combinado com queijo derretido.',
    price: 5.0,
    category: 'pasteis',
    image: pastelCarneQueijoImg,
  },
  {
    id: 'pastel-frango-queijo',
    name: 'Pastel de Frango com Queijo',
    description: 'Frango desfiado temperado envolvido em queijo derretido.',
    price: 5.0,
    category: 'pasteis',
    image: pastelFrangoQueijoImg,
  },
  {
    id: 'pastel-pizza',
    name: 'Pastel de Pizza',
    description: 'Clássico sabor de pizza em massa fresca frita na hora.',
    price: 5.0,
    category: 'pasteis',
    image: pastelPizzaImg,
  },
  {
    id: 'pastel-queijo',
    name: 'Pastel de Queijo',
    description: 'Recheio generoso de queijo derretido em massa estaladiça.',
    price: 5.0,
    category: 'pasteis',
    image: pastelQueijoImg,
  },
];

/**
 * Estrutura preparada para inserir posteriormente os sabores, tamanhos,
 * ingredientes e preços oficiais de pizzas do Caseirinho 24.
 */
export const PIZZA_CATALOG: PizzaItem[] = [];

export const PIZZA_PLACEHOLDER_SLOTS = [
  {
    id: 'pizza-slot-1',
    title: 'Sabores Tradicionais',
    subtitle: 'Consulte os sabores e tamanhos disponíveis.',
    description:
      'Massa fresca assada no ponto certo. Confirme connosco os sabores tradicionais disponíveis hoje.',
    image: pizzaTradicionalImg,
  },
  {
    id: 'pizza-slot-2',
    title: 'Sabores Especiais',
    subtitle: 'Consulte os sabores e tamanhos disponíveis.',
    description:
      'Combinações especiais preparadas na hora. Fale diretamente pelo WhatsApp para conhecer o menu do dia.',
    image: pizzaEspecialImg,
  },
  {
    id: 'pizza-slot-3',
    title: 'Tamanhos & Combos',
    subtitle: 'Consulte os sabores e tamanhos disponíveis.',
    description:
      'Disponível em diferentes tamanhos para partilhar. Peça confirmação de valores e disponibilidade.',
    image: pizzaCombosImg,
  },
];

export const CAFE_PRODUCTS: Product[] = [
  {
    id: 'bebida-cafe-expresso',
    name: 'Café Expresso',
    description: 'Curto, intenso e aromático, tirado na hora.',
    price: 0.8,
    category: 'bebidas',
    subcategory: 'cafe',
    image: cafeExpressoImg,
  },
  {
    id: 'bebida-cafe-normal',
    name: 'Café Normal',
    description: 'Café tradicional equilibrado e encorpado.',
    price: 0.8,
    category: 'bebidas',
    subcategory: 'cafe',
    image: cafeNormalImg,
  },
  {
    id: 'bebida-galao',
    name: 'Galão',
    description: 'Café espresso com leite quente cremoso em copo alto.',
    price: 1.2,
    category: 'bebidas',
    subcategory: 'cafe',
    image: galaoImg,
  },
];

export const CERVEJAS_PRODUCTS: Product[] = [
  {
    id: 'cerveja-antarctica-original',
    name: 'Antárctica Original',
    description: 'Cerveja pilsen brasileira bem gelada.',
    price: 2.8,
    category: 'bebidas',
    subcategory: 'cervejas',
    image: antarcticaOriginalImg,
  },
  {
    id: 'cerveja-brahma',
    name: 'Brahma',
    description: 'Cerveja leve, refrescante e cremosa.',
    price: 2.8,
    category: 'bebidas',
    subcategory: 'cervejas',
    image: brahmaImg,
  },
  {
    id: 'cerveja-heineken',
    name: 'Heineken',
    description: 'Lager premium de sabor puro e refrescante.',
    price: 2.0,
    category: 'bebidas',
    subcategory: 'cervejas',
    image: heinekenImg,
  },
  {
    id: 'cerveja-itaipava',
    name: 'Itaipava',
    description: 'Cerveja pilsen suave, servida fresca.',
    price: 2.0,
    category: 'bebidas',
    subcategory: 'cervejas',
    image: itaipavaImg,
  },
  {
    id: 'cerveja-skol',
    name: 'Skol',
    description: 'Cerveja pilsen leve e descontraída.',
    price: 2.8,
    category: 'bebidas',
    subcategory: 'cervejas',
    image: skolImg,
  },
  {
    id: 'cerveja-skol-beats',
    name: 'Skol Beats',
    description: 'Bebida mista refrescante pronta a servir.',
    price: 3.5,
    category: 'bebidas',
    subcategory: 'cervejas',
    image: skolBeatsImg,
  },
  {
    id: 'cerveja-super-bock-mini',
    name: 'Super Bock Mini',
    description: 'Clássica cerveja portuguesa em formato mini bem fresca.',
    price: 1.2,
    category: 'bebidas',
    subcategory: 'cervejas',
    image: superBockMiniImg,
  },
  {
    id: 'cerveja-super-bock-stout',
    name: 'Super Bock Stout',
    description: 'Cerveja preta encorpada com notas tostadas.',
    price: 1.5,
    category: 'bebidas',
    subcategory: 'cervejas',
    image: superBockStoutImg,
  },
  {
    id: 'cerveja-caracu',
    name: 'Caracu',
    description: 'Cerveja escura tipo stout, rica e marcante.',
    price: 3.5,
    category: 'bebidas',
    subcategory: 'cervejas',
    image: caracuImg,
  },
  {
    id: 'cerveja-somersby',
    name: 'Somersby',
    description: 'Sidra de maçã fresca e frutada.',
    price: 2.5,
    category: 'bebidas',
    subcategory: 'cervejas',
    image: somersbyImg,
  },
  {
    id: 'cerveja-fino-super-bock',
    name: 'Fino Super Bock Chopp',
    description: 'Chopp dourado tirado à pressão com espuma cremosa.',
    price: 1.2,
    category: 'bebidas',
    subcategory: 'cervejas',
    image: finoSuperBockImg,
  },
];

export const REFRIGERANTES_PRODUCTS: Product[] = [
  {
    id: 'refri-agua-sem-gas',
    name: 'Água sem gás',
    description: 'Água mineral natural fresca.',
    price: 1.0,
    category: 'bebidas',
    subcategory: 'refrigerantes',
    image: aguaSemGasImg,
  },
  {
    id: 'refri-antarctica-lata',
    name: 'Antárctica Lata',
    description: 'Guaraná Antárctica original em lata fresca.',
    price: 2.0,
    category: 'bebidas',
    subcategory: 'refrigerantes',
    image: antarcticaLataImg,
  },
  {
    id: 'refri-coca-cola-lata',
    name: 'Coca-Cola Lata',
    description: 'Refrigerante clássico bem gelado em lata.',
    price: 2.0,
    category: 'bebidas',
    subcategory: 'refrigerantes',
    image: cocaColaLataImg,
  },
  {
    id: 'refri-coca-cola-zero-lata',
    name: 'Coca-Cola Zero Lata',
    description: 'Sabor original sem açúcar em lata bem gelada.',
    price: 2.0,
    category: 'bebidas',
    subcategory: 'refrigerantes',
    image: cocaColaZeroLataImg,
  },
  {
    id: 'refri-fanta-laranja-lata',
    name: 'Fanta Laranja Lata',
    description: 'Refrigerante refrescante sabor a laranja.',
    price: 2.0,
    category: 'bebidas',
    subcategory: 'refrigerantes',
    image: fantaLaranjaLataImg,
  },
  {
    id: 'refri-sprite-lata',
    name: 'Sprite Lata',
    description: 'Refrigerante lima-limão cristalino e fresco.',
    price: 2.0,
    category: 'bebidas',
    subcategory: 'refrigerantes',
    image: spriteLataImg,
  },
  {
    id: 'refri-agua-das-pedras',
    name: 'Água das Pedras',
    description: 'Água mineral natural naturalmente gaseificada.',
    price: 1.8,
    category: 'bebidas',
    subcategory: 'refrigerantes',
    image: aguaDasPedrasImg,
  },
  {
    id: 'refri-chispa-limao-2l',
    name: 'Chispa Limão 2L',
    description: 'Garrafa familiar 2L sabor limão para partilhar.',
    price: 2.0,
    category: 'bebidas',
    subcategory: 'refrigerantes',
    image: chispaLimao2lImg,
  },
  {
    id: 'refri-coca-cola-15l',
    name: 'Coca-Cola 1,5L',
    description: 'Garrafa de 1,5L ideal para acompanhar a refeição.',
    price: 4.0,
    category: 'bebidas',
    subcategory: 'refrigerantes',
    image: cocaCola15lImg,
  },
  {
    id: 'refri-fanta-laranja-15l',
    name: 'Fanta Laranja 1,5L',
    description: 'Garrafa de 1,5L sabor laranja para toda a família.',
    price: 4.0,
    category: 'bebidas',
    subcategory: 'refrigerantes',
    image: fantaLaranja15lImg,
  },
  {
    id: 'refri-compal',
    name: 'Compal',
    description: 'Néctar de fruta clássico servido bem fresco.',
    price: 1.5,
    category: 'bebidas',
    subcategory: 'refrigerantes',
    image: compalImg,
  },
  {
    id: 'refri-energetico',
    name: 'Energético',
    description: 'Bebida energética gelada para recarregar energias.',
    price: 2.0,
    category: 'bebidas',
    subcategory: 'refrigerantes',
    image: energeticoImg,
  },
];

export const ACAI_SIZES: AcaiSizeOption[] = [
  {
    id: 'acai-pequeno',
    label: 'Pequeno',
    price: 7.0,
    description: 'Dose individual cremosa com frutas e complementos à escolha.',
    image: acaiPequenoImg,
  },
  {
    id: 'acai-medio',
    label: 'Médio',
    price: 9.0,
    description: 'O tamanho preferido para matar a vontade com equilíbrio perfeito.',
    image: acaiMedioImg,
  },
  {
    id: 'acai-grande',
    label: 'Grande',
    price: 11.0,
    description: 'Taça generosa de açaí puro e cremoso para saborear sem pressa.',
    image: acaiGrandeImg,
  },
];

export const ACAI_FRUITS = ['Banana', 'Ananás'] as const;

export const ACAI_TOPPINGS = [
  'Leite condensado',
  'Leite em pó',
  'Granola',
  'Neston',
] as const;
