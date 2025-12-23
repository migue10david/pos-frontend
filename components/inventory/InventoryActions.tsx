"use client";

import { Button } from "@/components/ui/button";
import { updateProduct } from "@/lib/actions/productActions";
import { ProductValues, UpdateProductSchema, UpdateProductValues } from "@/lib/schemas/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { Pencil } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Label } from "../ui/label";
import { Input } from "../ui/input";

type Props = {
  productId: string;
};

const InventoryActions = ({ productId }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const { register, handleSubmit } = useForm<UpdateProductValues>({
    resolver: zodResolver(UpdateProductSchema),
    defaultValues: {
      name: "",
      price: 0,
    },
  });

  const onSubmit = async (data: UpdateProductValues) => {
    const response = await updateProduct(productId, data);
    if (response.ok) {
      toast.success("Producto actualizado");
      setIsOpen(false);
      router.refresh();
    } else {
      toast.error("Error al actualizar el producto");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      {/* Botón para abrir el modal */}
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="hover:bg-blue-50 hover:text-blue-600"
        >
          <Pencil className="h-4 w-4" />
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Actualizar producto</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid gap-3">
            <Label htmlFor="name">Nombre</Label>
            <Input id="name" type="text" {...register("name")} />
          </div>

          <div className="grid gap-3">
            <Label htmlFor="price">Precio</Label>
            <Input
              id="price"
              type="number"
              {...register("price", { valueAsNumber: true })}
            />
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" type="button">
                Cancel
              </Button>
            </DialogClose>

            <Button type="submit">Guardar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default InventoryActions;
