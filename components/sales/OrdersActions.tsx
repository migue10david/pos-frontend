"use client"


import { confirmOrder } from "@/lib/actions/ordersAction";
import { Button } from "../ui/button";
import { Check } from "lucide-react";
import { toast } from "sonner";

type Props = {
    orderId: string;
}

const OrdersActions = ({ orderId }: Props) => {

    const handleConfirmOrder = async () => {
        const response = await confirmOrder(orderId);
        console.log(response);
        if (response.ok) {
            toast.success("Orden confirmada");
        }
        else {
            toast.error("Error al confirmar la orden");
        }
    };

  return (
    <Button variant="outline" className="text-xs" onClick={handleConfirmOrder}>
      <Check />
    </Button>
  );
};

export default OrdersActions;
