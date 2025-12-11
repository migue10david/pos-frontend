export type Product = {
  id: string;
  name: string;
  price: number;
  code: string;
  stock: number;
};

export type CreateProduct = {
  name: string;
  code: string;
  price: number;
  stock: number;
}

export type Order = {
  id: string;
  userId: string;
  payMethod: string;
  total: number;
  status: string;
  createdAt: Date;
}

export type Item = {
  productId: string;
  quantity: number;
}

export type CreateOrder = {
  items: Item[];
  payMethod: string;
}
