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

export type UpdateProduct = {
  name: string;
  price: number;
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

export type LastDays = {
  day: string;
  total: number;
}

export type TodaySales = {
  _sum: {
    total: number;
  }
  _count: number;
}

export type CreateMovement = {
  productId: string;
  type: "IN";
  quantity: number;
}
