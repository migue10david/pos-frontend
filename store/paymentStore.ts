import { create } from "zustand";
import { persist } from "zustand/middleware";

interface PaymentState {
  paymentMethod: string;
  setPaymentMethod: (method: string) => void;
}

export const usePaymentStore = create<PaymentState>()(
  persist(
    (set) => ({
      paymentMethod: "CASH",
      setPaymentMethod: (method) => set({ paymentMethod: method }),
    }),
    {
      name: "pos-payment-store",
    }
  )
);