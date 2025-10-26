import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogDestructive,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { ProductItem } from "@/lib/types";
import { IconPhoto, IconX } from "@tabler/icons-react";
import { useContext, useEffect, useState } from "react";
import { SelectedProductsContext } from "@/app/providers";
import { products } from "@/lib/data";

export function DataTable() {
  const [data, setData] = useState<ProductItem[]>([]);

  const selectedProductsContext = useContext(SelectedProductsContext);

  if (!selectedProductsContext) return null;

  const { selectedProducts, setSelectedProducts } = selectedProductsContext;

  useEffect(() => {
    if (selectedProducts.length === 0) return;

    // GET DATA OF PRODUCTS BY GIVING ALL THE IDS
    // fetch("/api/products/by-ids", {
    //   method: "POST",
    //   body: JSON.stringify({ ids: selectedProducts }),
    // })
    //   .then((res) => res.json())
    //   .then(setData);

    setData(
      //   products.filter((product) => selectedProducts.includes(product.id))
      products.filter((productA) =>
        selectedProducts.some((productB) => productB.id === productA.id)
      )
    );
  }, [selectedProducts]);

  const handleRemoveItemFromList = (id: number) => {
    setSelectedProducts((prev) =>
      prev.filter((productB) => productB.id !== id)
    );

    // MAJ data
    setData((prev) => prev.filter((productB) => productB.id !== id));
  };

  const handleChangeItemQuantityFromList = (
    id: number,
    newQuantity: number
  ) => {
    setSelectedProducts((prev) =>
      prev.map((productB) =>
        productB.id === id ? { ...productB, quantity: newQuantity } : productB
      )
    );
  };

  return (
    <div className="overflow-hidden rounded-md border px-5">
      <Table>
        <TableBody>
          {data.map((product, index) => {
            const { name, description, category, id } = product;
            const quantity = selectedProducts.find(
              (productB) => productB.id == product.id
            )?.quantity;

            return (
              <TableRow key={id}>
                <TableCell className="w-[6vw]">
                  <div className="h-[5vw] w-[5vw] min-w-[50px] min-h-[50px] bg-accent rounded overflow-hidden flex items-center justify-center">
                    <IconPhoto color="var(--sidebar-ring)" stroke={2} />
                  </div>
                </TableCell>
                <TableCell className="@sm/main:max-w-[200px] @xl/main:max-w-[250px]">
                  <p className="font-semibold text-[1rem]">{name}</p>
                  <p className="text-muted-foreground truncate">
                    {description}
                  </p>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary">{category}</Badge>
                </TableCell>
                {/* <TableCell>Quantité : {quantity}</TableCell> */}
                <TableCell>
                  <div className="flex items-center gap-2">
                    <label
                      htmlFor={`quantity-${id}`}
                      className="text-sm text-muted-foreground"
                    >
                      Qté :
                    </label>
                    <input
                      id={`quantity-${id}`}
                      type="number"
                      min={1}
                      className="w-16 border rounded px-2 py-1 text-center"
                      value={quantity ?? 1}
                      onChange={(e) =>
                        handleChangeItemQuantityFromList(
                          id,
                          parseInt(e.target.value)
                        )
                      }
                    />
                  </div>
                </TableCell>
                {/* <TableCell
                  className="cursor-pointer"
                  onClick={() => handleRemoveItemFromList(id)}
                >
                  <IconX color="var(--color-destructive)" />
                </TableCell> */}
                <TableCell>
                  <AlertDialog>
                    <AlertDialogTrigger className="cursor-pointer">
                      <IconX color="var(--color-destructive)" />
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Êtes-vous sûr ?</AlertDialogTitle>
                        <AlertDialogDescription>
                          Voulez-vous vraiment supprimer <b>{name}</b> de votre
                          demande ?
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Annuler</AlertDialogCancel>
                        <AlertDialogDestructive
                          onClick={() => handleRemoveItemFromList(id)}
                        >
                          Supprimer
                        </AlertDialogDestructive>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
