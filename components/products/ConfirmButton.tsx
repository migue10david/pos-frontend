"use client"

import { useCartStore } from "@/store/cartStore"
import { Button } from "../ui/button"
import { createOrder } from "@/lib/actions/ordersAction"
import { usePaymentStore } from "@/store/paymentStore"
import { toast } from "sonner"

const ConfirmButton = () => {

    const orderItems = useCartStore(state => state.items)
    const clearCart = useCartStore(state => state.clearCart)
    const items = orderItems.map((item) => ({
        productId: item.id,
        quantity: item.quantity
    }))

    const payMethod = usePaymentStore(state => state.paymentMethod)

    const handleCreateOrder = async () => {
        const order = {
            items,
            payMethod
        }
        const response = await createOrder(order)
        if (response.ok) {
          toast.success("Orden creada exitosamente")
          clearCart()
        }
        else {
          toast.error("Error al crear la orden")
        }
    }

  return (
    <Button className='w-full' onClick={handleCreateOrder}>Crear Orden</Button>
  )
}

export default ConfirmButton
