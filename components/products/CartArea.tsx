"use client";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import React, { useState } from "react";
import { ScrollArea } from "../ui/scroll-area";
import { useCartStore } from "@/store/cartStore";
import { Button } from "../ui/button";
import ConfirmButton from "./ConfirmButton";
import { Input } from "../ui/input";
import { usePaymentStore } from "@/store/paymentStore";

const CartArea = () => {
  const [pay, setPay] = useState<number>(0);

  const items = useCartStore((state) => state.items);
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const paymentMethod = usePaymentStore((state) => state.paymentMethod);
  const setPaymentMethod = usePaymentStore((state) => state.setPaymentMethod);

  const totalAmount = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="w-full md:w-[400px] border-l  flex flex-col h-full bg-[#FFFFFF]">
      <div className="p-4 border-b bg-background">
        <h2 className="font-semibold text-lg flex items-center gap-2">
          <ShoppingCart className="h-5 w-5" />
          Carrito de Compra
        </h2>
      </div>

      <ScrollArea className="h-[580px] p-4">
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 bg-background p-3 rounded-lg border"
            >
              <div className="flex-1 min-w-0">
                <h4 className="font-medium truncate">{item.name}</h4>
                <p className="text-sm text-muted-foreground">
                  ${item.price.toFixed(2)} x {item.quantity}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 bg-transparent"
                  onClick={() => decreaseQuantity(item.id)}
                >
                  <Minus className="h-3 w-3" />
                </Button>
                <span className="w-8 text-center font-medium">
                  {item.quantity}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 bg-transparent"
                  onClick={() => increaseQuantity(item.id)}
                >
                  <Plus className="h-3 w-3" />
                </Button>
              </div>
              <div className="text-right min-w-[60px]">
                <div className="font-bold">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            </div>
          ))}
          {items.length === 0 && (
            <div className="text-center text-muted-foreground py-8">
              El carrito está vacío
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="p-4 bg-background border-t space-y-4">
        <div className="space-y-2">
          <div className="flex flex-col text-xl font-bold ">
            <div className="flex justify-between items-center p-3 bg-secondary rounded-lg">
              <span className="text-lg font-semibold text-foreground">
                Total
              </span>
              <span className="text-xl font-bold text-primary">
                ${totalAmount.toFixed(2)}
              </span>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Monto recibido
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  $
                </span>
                <Input
                  type="number"
                  min="0"
                  value={pay}
                  onChange={(e) => setPay(Number(e.target.value) || 0)}
                  placeholder="0.00"
                  className="pl-8 text-lg font-medium"
                />
              </div>
              <div className="text-right text-sm text-muted-foreground">
                Vuelto:{" "}
                <span className="font-medium text-green-600">
                  ${Math.max(0, pay - totalAmount).toFixed(2)}
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant={paymentMethod === "CASH" ? "default" : "outline"}
                className={`h-12 text-base font-medium transition-all ${
                  paymentMethod === "CASH"
                    ? "bg-green-600 hover:bg-green-700"
                    : ""
                }`}
                onClick={() => setPaymentMethod("CASH")}
              >
                💵 Efectivo
              </Button>
              <Button
                variant={paymentMethod === "TRANSFER" ? "default" : "outline"}
                className={`h-12 text-base font-medium transition-all ${
                  paymentMethod === "TRANSFER"
                    ? "bg-blue-600 hover:bg-blue-700"
                    : ""
                }`}
                onClick={() => setPaymentMethod("TRANSFER")}
              >
                📲 Transferencia
              </Button>
            </div>
          </div>
          <div></div>
          <ConfirmButton />
        </div>

        {/* <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              className="w-full text-destructive hover:text-destructive bg-transparent"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Limpiar
            </Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="w-full" >
                  Cobrar
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Confirmar Pago</DialogTitle>
                  <DialogDescription>
                    Selecciona el método de pago para completar la venta de ${250}
                  </DialogDescription>
                </DialogHeader>
                <div className="grid grid-cols-3 gap-4 py-4">
                  <Button
                    variant="outline"
                    className="flex flex-col h-24 gap-2 bg-transparent"
                  >
                    <Banknote className="h-8 w-8" />
                    Efectivo
                  </Button>
                  <Button
                    variant="outline"
                    className="flex flex-col h-24 gap-2 bg-transparent"
                  >
                    <CreditCard className="h-8 w-8" />
                    Tarjeta
                  </Button>
                  <Button
                    variant="outline"
                    className="flex flex-col h-24 gap-2 bg-transparent"
                  >
                    <Wallet className="h-8 w-8" />
                    Otro
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div> */}
      </div>
    </div>
  );
};

export default CartArea;
