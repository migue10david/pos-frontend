import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  code: string;
  stock: number;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  addToCart: (item: Omit<CartItem, "quantity">) => boolean;
  increaseQuantity: (id: string) => boolean;
  decreaseQuantity: (id: string) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addToCart: (item) => {
        const existing = get().items.find((i) => i.id === item.id);

        // Si ya existe → intentar aumentar cantidad
        if (existing) {
          if (existing.quantity + 1 > existing.stock) return false;

          set({
            items: get().items.map((i) =>
              i.id === item.id
                ? { ...i, quantity: i.quantity + 1 }
                : i
            ),
          });

          return true;
        }

        // Si no existe → agregar con quantity = 1
        set({
          items: [
            ...get().items,
            {
              ...item,
              quantity: 1,
            },
          ],
        });
        return true;
      },

      increaseQuantity: (id) => {
        const item = get().items.find((i) => i.id === id);
        if (!item) return false;

        if (item.quantity + 1 > item.stock) return false;

        set({
          items: get().items.map((i) =>
            i.id === id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        });
        return true;
      },

      decreaseQuantity: (id) => {
        const item = get().items.find((i) => i.id === id);
        if (!item) return;

        if (item.quantity === 1) {
          // Si baja a 0 → eliminar del carrito
          set({
            items: get().items.filter((i) => i.id !== id),
          });
          return;
        }

        set({
          items: get().items.map((i) =>
            i.id === id ? { ...i, quantity: i.quantity - 1 } : i
          ),
        });
      },

      removeFromCart: (id) => {
        set({
          items: get().items.filter((i) => i.id !== id),
        });
      },

      clearCart: () => set({ items: [] }),
    }),
    {
      name: "pos-cart-store",
    }
  )
);
