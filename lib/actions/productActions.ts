"use server";

import { CreateProduct, Product, UpdateProduct } from "../types/modelTypes";
import { BACKEND_URL } from "../utils";
import { getSession } from "../session";

export type Filter = {
  name?: string;
};

type Props = {
  page: number;
  limit: number;
  filters?: Filter;
};

export const getProducts = async ({ page = 1, limit = 10, filters }: Props) => {
  const currentPage = page;
  const limitPage = limit;
  const url = new URL(`${BACKEND_URL}/products`);
  url.searchParams.append("page", currentPage.toString());
  url.searchParams.append("limit", limitPage.toString());
  if (filters?.name) {
    url.searchParams.append("name", filters.name);
  }
  const res = await fetch(`${url.toString()}`, {
    cache: "no-store",
  });
  const response = await res.json();
  return {
    products: response.data as Product[],
    totalPages: response.totalPages as number,
    limit: response.limit as number,
    total: response.total as number,
  };
};

export const createProduct = async (data: CreateProduct) => {
  const session = await getSession();
  const token = session?.accessToken;

  if (!token) {
    return { error: "Not authenticated" };
  }

  const res = await fetch(`${BACKEND_URL}/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
    cache: "no-store",
  });

  const result = await res.json();

  if (!res.ok) {
    return { ok: false, error: result.message };
  }

  return { ok: true, data: result };
};

export const updateProduct = async (id: string, data: UpdateProduct) => {
  const session = await getSession();
  const token = session?.accessToken;

  if (!token) {
    return { error: "Not authenticated" };
  }

  const res = await fetch(`${BACKEND_URL}/products/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
    cache: "no-store",
  });

  const result = await res.json();

  if (!res.ok) {
    return { ok: false, error: result.message };
  }

  return { ok: true, data: result };
};
