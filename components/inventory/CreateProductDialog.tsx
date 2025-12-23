"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createProduct } from "@/lib/actions/productActions"
import { ProductSchema, ProductValues } from "@/lib/schemas/schemas"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

export function CreateProductDialog() {

  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const {register, handleSubmit} = useForm<ProductValues>({
    resolver: zodResolver(ProductSchema),
    defaultValues: {
      name: "",
      code: "",
      cost: 0,
      price: 0,
      stock: 0,
    }
  })

  const onSubmit = async (data: ProductValues) => {
    const response = await createProduct(data);
    if (response.ok) {
      toast.success("Producto creado exitosamente");
      setIsOpen(false);
      router.refresh();
    }
    else {
      toast.error("Error al crear producto");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      
      {/* Botón para abrir el modal */}
      <DialogTrigger asChild>
        <Button variant="outline">Crear Producto</Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px]">

        <DialogHeader>
          <DialogTitle>Crear nuevo producto</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid gap-3">
            <Label htmlFor="name">Nombre</Label>
            <Input id="name" type="text" {...register("name")} />
          </div>

          <div className="grid gap-3">
            <Label htmlFor="code">Código</Label>
            <Input id="code" type="text" {...register("code")} />
          </div>

          <div className="grid gap-3">
            <Label htmlFor="cost">Costo</Label>
           <Input id="cost" type="number" {...register("cost", { valueAsNumber: true })} />
          </div>

          <div className="grid gap-3">
            <Label htmlFor="price">Precio</Label>
           <Input id="price" type="number" {...register("price", { valueAsNumber: true })} />
          </div>

          <div className="grid gap-3">
            <Label htmlFor="stock">Stock</Label>
            <Input id="stock" type="number" {...register("stock", { valueAsNumber: true })} />
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" type="button">Cancel</Button>
            </DialogClose>

            <Button type="submit">Guardar</Button>
          </DialogFooter>
        </form>

      </DialogContent>
    </Dialog>
  )
}
