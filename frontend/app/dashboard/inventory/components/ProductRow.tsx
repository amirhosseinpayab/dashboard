import { TableRow, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { EditProductDialog } from "./EditProductDialog";

export const toPersianNumber = (num: number | string) => {
  return num.toString().replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
};

export function ProductRow({ product, updateProduct, deleteProduct }: any) {
  const getStatus = (stock: number) => {
    if (stock > 10) return { label: "موجود", color: "bg-green-500" };
    if (stock > 0) return { label: "کم", color: "bg-yellow-500" };
    return { label: "ناموجود", color: "bg-red-500" };
  };

  const status = getStatus(product.stock);

  return (
    <TableRow>
      <TableCell className="text-right">{product.name}</TableCell>
      <TableCell className="text-right">{toPersianNumber(product.stock)}</TableCell>
      <TableCell className="text-right">{toPersianNumber(product.price)}</TableCell>
      <TableCell>
        <span
          className={`${status.color} text-white px-2 py-1 rounded-md text-xs`}
        >
          {status.label}
        </span>
      </TableCell>
      <TableCell className="flex gap-2">
        <EditProductDialog product={product} updateProduct={updateProduct} />
        <Button
          size="sm"
          variant="destructive"
          onClick={() => deleteProduct({ variables: { id: product.id } })}
        >
          حذف
        </Button>
      </TableCell>
    </TableRow>
  );
}
