import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Product } from "../types";
import { ProductRow } from "./ProductRow";

export function InventoryTable({
  products,
  updateProduct,
  deleteProduct,
}: any) {
  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="text-right">نام</TableHead>
            <TableHead className="text-right">تعداد</TableHead>
            <TableHead className="text-right">قیمت</TableHead>
            <TableHead className="text-right">موجودی</TableHead>
            <TableHead className="text-right">عملیات</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {products.map((p: Product) => (
            <ProductRow
              key={p.id}
              product={p}
              updateProduct={updateProduct}
              deleteProduct={deleteProduct}
            />
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
