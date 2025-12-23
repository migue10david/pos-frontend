"use client"


import { confirmOrder } from "@/lib/actions/ordersAction";
import { Button } from "../ui/button";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

type Props = {
    orderId: string;
}

const OrdersActions = ({ orderId }: Props) => {
  const router = useRouter();
    const handleConfirmOrder = async () => {
        const response = await confirmOrder(orderId);
        if (response.ok) {
            toast.success("Orden confirmada");
            router.refresh();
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
