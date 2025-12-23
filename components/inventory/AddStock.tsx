"use client";

import { Button } from "@/components/ui/button";
import { CreateMovementSchema, CreateMovementValues } from "@/lib/schemas/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import {  Plus } from "lucide-react";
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
import { createMovement } from "@/lib/actions/inventoryActions";

type Props = {
  productId: string;
};

const AddStock = ({ productId }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const { register, handleSubmit } = useForm<CreateMovementValues>({
    resolver: zodResolver(CreateMovementSchema),
    defaultValues: {
      quantity: 0,
      type: "IN",
    },
  });

  const onSubmit = async (data: CreateMovementValues) => {
    const sendData = {
      productId,
      ...data,
    }
    const response = await createMovement(sendData);
    if (response.ok) {
      toast.success("Stock actualizado");
      setIsOpen(false);
      router.refresh();
    } else {
      toast.error("Error al actualizar el stock producto");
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
          <Plus className="h-4 w-4" />
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Actualizar producto</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          <div className="grid gap-3">
            <Label htmlFor="quantity">Cantidad</Label>
            <Input
              id="quantity"
              type="number"
              {...register("quantity", { valueAsNumber: true })}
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

export default AddStock;
