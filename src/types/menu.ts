export type CategoryId =
  | 'lanches'
  | 'pasteis'
  | 'pizzas'
  | 'bebidas'
  | 'acai';

export type DrinkSubcategoryId = 'cafe' | 'cervejas' | 'refrigerantes';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: CategoryId;
  subcategory?: DrinkSubcategoryId;
  image: string;
}

export interface PizzaItem {
  id: string;
  name: string;
  ingredients: string;
  sizes: Array<{
    label: string;
    price: number;
  }>;
  image?: string;
}

export interface AcaiSizeOption {
  id: string;
  label: string;
  price: number;
  description: string;
  image: string;
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  name: string;
  unitPrice: number;
  quantity: number;
  category: CategoryId;
  details?: string;
}

export interface CustomerInfo {
  name: string;
  notes: string;
}
