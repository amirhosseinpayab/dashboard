"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { useProducts } from "./hooks/useProducts";
import { InventoryTable } from "./components/InventoryTable";
import { AddProductDialog } from "./components/AddProductDialog";

export default function InventoryPage() {
  const [search, setSearch] = useState("");

  const {
    products,
    loading,
    addProduct,
    updateProduct,
    deleteProduct,
  } = useProducts();

  const filtered = products.filter((p: { name: string; }) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p>در حال بارگیری دیتا از سرور</p>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between">
        <h1 className="text-xl font-bold">موجودی کالا</h1>

        <AddProductDialog addProduct={addProduct} />
      </div>

      <Input
        placeholder="جستجو..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="max-w-sm"
      />

      <InventoryTable
        products={filtered}
        updateProduct={updateProduct}
        deleteProduct={deleteProduct}
      />
    </div>
  );
}