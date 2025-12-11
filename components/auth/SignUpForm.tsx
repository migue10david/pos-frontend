"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SignUpFormSchema, SignUpValues } from "@/lib/schemas/schemas";
import { redirect } from "next/navigation";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { createSession } from "@/lib/session";
import { BACKEND_URL } from "@/lib/utils";

const SignUpForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpValues>({
    resolver: zodResolver(SignUpFormSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: SignUpValues) => {
    const response = await fetch(`${BACKEND_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    const res = await response.json();
    if (response.ok) {
      redirect("/login");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name" className="text-red-800">
          Nombre
        </Label>
        <Input
          id="name"
          type="name"
          placeholder="Juan Perez"
          className="focus-visible:ring-red-300 border-red-200"
          {...register("name", { required: true })}
        />
        <p>{errors.name?.message}</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email" className="text-red-800">
          Correo Electrónico
        </Label>
        <Input
          id="email"
          type="email"
          placeholder="md@example.com"
          className="focus-visible:ring-red-300 border-red-200"
          {...register("email", { required: true })}
        />
        <p>{errors.email?.message}</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="password" className="text-red-800">
          Contraseña
        </Label>
        <Input
          id="password"
          type="password"
          className="focus-visible:ring-red-300 border-red-200"
          {...register("password", { required: true })}
        />
        <p>{errors.password?.message}</p>
      </div>

      <Button
        type="submit"
        className="w-full bg-red-600 hover:bg-red-700 text-yellow-50 shadow-md hover:shadow-lg transition-all"
      >
        Registrate
      </Button>
    </form>
  );
};

export default SignUpForm;
