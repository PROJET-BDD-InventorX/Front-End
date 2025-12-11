import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { IconPhoto } from "@tabler/icons-react";

import { Copy, Product } from "@/lib/types";

// On stocke les id et les quantités des produits sélectionnés dans le contexte
// Par contre, on affiche les données complètes des produits passées en props, que l'on envoie dans un state afin de modifier l'affichage au besoin

export function DataTable({
  data,
}: {
  data: { products: Product[]; productsWithCopies: Product[] };
}) {
  const { products, productsWithCopies } = data;

  const getCopies = (productID: number) => {
    const index = productsWithCopies.findIndex((_) => _.id === productID);

    return (
      productsWithCopies[index]?.copies_list
        ?.map((copy: Copy) => copy.serial_number + ` (ID: ${copy.id})`)
        .join(", ") || "Aucune copie"
    );
  };

  return (
    <div className="overflow-hidden rounded-md border px-5">
      <Table>
        <TableBody>
          {products.map((product, index) => {
            const { name, category_name, id, quantity } = product;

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
                    Numéros de séries : {getCopies(id)}
                  </p>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary">{category_name}</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    Qté : {quantity}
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
