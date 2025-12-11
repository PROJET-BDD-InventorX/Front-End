import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
import { Dispatch, SetStateAction } from "react";
import { Product } from "@/lib/types";

export function DataTable({
  data,
  setActualLoanProducts,
}: {
  data: Product[] | null;
  setActualLoanProducts: Dispatch<SetStateAction<Product[] | null>>;
}) {
  return (
    <div className="overflow-hidden rounded-md border px-5">
      <Table>
        <TableBody>
          {data &&
            data.map((product, index) => {
              const { name, description, category_name, id, quantity } =
                product;

              const handleChangeItemQuantity = (quantity: number) => {
                setActualLoanProducts(
                  (prev) =>
                    prev?.map((_, i) =>
                      _.id === id ? { ..._, quantity: quantity } : _
                    ) ?? null
                );
              };

              // const handleRemoveItem = () => {
              //   setActualLoanProducts(
              //     (prev) => prev?.filter((_, i) => _.id !== id) || null
              //   );
              // };

              if (quantity === 0) return null;

              return (
                <TableRow key={index}>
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
                        onChange={(e) =>
                          handleChangeItemQuantity(parseInt(e.target.value))
                        }
                      />
                    </div>
                  </TableCell>
                  <TableCell>
                    <AlertDialog>
                      <AlertDialogTrigger className="cursor-pointer">
                        <IconX color="var(--color-destructive)" />
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Êtes-vous sûr ?</AlertDialogTitle>
                          <AlertDialogDescription>
                            Voulez-vous vraiment supprimer <b>{name}</b> de
                            votre demande ?
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Annuler</AlertDialogCancel>
                          <AlertDialogDestructive
                            onClick={() => handleChangeItemQuantity(0)}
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
