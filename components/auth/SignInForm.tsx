"use client"

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SignInFormSchema, SignInValues } from "@/lib/schemas/schemas";
import { redirect } from "next/navigation";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { createSession } from "@/lib/session";
import { BACKEND_URL } from "@/lib/utils";

const SignInForm = () => {

    const {register, handleSubmit, formState: {errors}} = useForm<SignInValues>({
        resolver: zodResolver(SignInFormSchema),
        defaultValues: {
            email: "",
            password: ""
        }
    })

    const onSubmit = async (data: SignInValues) => {
    const response = await fetch(`${BACKEND_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    const res = await response.json();
    if (response.ok) {
      await createSession({
        user: {
          id: res.user.id,
          name: res.user.name,
          role: res.user.role,
        },
        accessToken: res.accessToken,
        refreshToken: res.refreshToken,
      });
      redirect("/");
    }
  };

  return (
   <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="email" className="text-red-800">
          Correo Electrónico
        </Label>
        <Input
          id="email"
          type="email"
          placeholder="md@example.com"
          className="focus-visible:ring-red-300 border-red-200"
          {...register("email", {required: true})}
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
          {...register("password", {required: true})}
        />
        <p>{errors.password?.message}</p>
      </div>

      <Button
        type="submit"
        className="w-full bg-red-600 hover:bg-red-700 text-yellow-50 shadow-md hover:shadow-lg transition-all"
      >
        Inicia Sesion
      </Button>
    </form>
  )
}

export default SignInForm
