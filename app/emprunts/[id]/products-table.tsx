import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogDestructive,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { IconPhoto, IconX } from "@tabler/icons-react";
import { useContext, useEffect, useState } from "react";
import { SelectedProductsContext } from "@/app/providers";

import { Product } from "@/lib/types";

// On stocke les id et les quantités des produits sélectionnés dans le contexte
// Par contre, on affiche les données complètes des produits passées en props, que l'on envoie dans un state afin de modifier l'affichage au besoin

export function DataTable({ data }: { data: Product[] }) {
  useEffect(() => {
    console.log("data client", data);
  }, []);

  return (
    <div className="overflow-hidden rounded-md border px-5">
      <Table>
        <TableBody>
          {data.map((product, index) => {
            const { name, description, category_name, id, quantity } = product;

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
                  <Badge variant="secondary">{category_name}</Badge>
                </TableCell>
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
                    />
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
