"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type FormValues = {
  name: string;
  stock: number;
  price: number;
};

export function EditProductDialog({ product, updateProduct }: any) {
  const [open, setOpen] = useState(false);

  const { register, handleSubmit } = useForm<FormValues>({
    defaultValues: {
      name: product.name,
      stock: product.stock,
      price: product.price,
    },
  });

  const onSubmit = (data: FormValues) => {
    updateProduct({
      variables: {
        id: product.id,
        name: data.name,
        stock: Number(data.stock),
        price: Number(data.price),
      },
    });

    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          ویرایش
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md p-6 [&>button]:left-4 [&>button]:right-auto">
        <DialogHeader>
          <DialogTitle>ویرایش محصول</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <Input placeholder="نام" {...register("name")} required />
          <Input
            type="number"
            placeholder="تعداد"
            {...register("stock")}
            required
          />
          <Input
            type="number"
            placeholder="قیمت"
            {...register("price")}
            required
          />

          <Button className="w-full" type="submit">
            ذخیره تغییرات
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
