"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function AddProductDialog({ addProduct }: any) {
  const [open, setOpen] = useState(false);
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data: any) => {
    addProduct({
      variables: {
        name: data.name,
        stock: Number(data.stock),
        price: Number(data.price),
      },
    });

    reset();
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>افزودن کالا</Button>
      </DialogTrigger>

      <DialogContent className="[&>button]:left-4 [&>button]:right-auto">
        <DialogHeader>
          <DialogTitle>افزودن محصول</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <Input placeholder="نام" {...register("name")} required />
          <Input
            type="number"
            {...register("stock")}
            placeholder="تعداد"
            required
          />
          <Input
            type="number"
            {...register("price")}
            placeholder="قیمت"
            required
          />

          <Button type="submit" className="w-full">
            ثبت
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
