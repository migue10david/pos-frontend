"use server";

import { cookies } from "next/headers";
import { CreateProduct, Product } from "../types/modelTypes";
import { BACKEND_URL } from "../utils";
import { getSession } from "../session";

type Props = {
  page: number;
  limit: number;
};

export const getProducts = async ({ page = 1, limit = 10 }: Props) => {
  const currentPage = page;
  const limitPage = limit;
  const res = await fetch(
    `${BACKEND_URL}/products?page=${currentPage}&limit=${limitPage}`,
    {
      cache: "no-store",
    }
  );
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
