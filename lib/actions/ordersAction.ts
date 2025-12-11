"use server"

import { getSession } from "../session";
import { CreateOrder, Order } from "../types/modelTypes";
import { BACKEND_URL } from "../utils";

export const getOrders = async () => {
  const res = await fetch(`${BACKEND_URL}/order`);
  const response = await res.json();
  return response as Order[];
};

export const createOrder = async (order: CreateOrder) => {

 const session = await getSession();
    const token = session?.accessToken;

    if (!token) {
        return { error: "Not authenticated" };
    }

  const res = await fetch(`${BACKEND_URL}/order`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(order),
  });
  const response = await res.json();
   if (!res.ok) {
    return { ok: false, error: response.message };
  }
  return { ok: true, data: response };
};

export const confirmOrder = async (orderId: string) => {
    const session = await getSession();
    const token = session?.accessToken;

    if (!token) {
        return { error: "Not authenticated" };
    }

  const res = await fetch(`${BACKEND_URL}/order/${orderId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  });
  const response = await res.json();
  if (!res.ok) {
    return { ok: false, error: response.message };
  }
  return { ok: true, data: response };
};