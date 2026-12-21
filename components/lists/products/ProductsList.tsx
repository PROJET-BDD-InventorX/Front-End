import {
  SelectedProductsContext,
  UserPublicDataContext,
} from "@/app/providers";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemHeader,
  ItemTitle,
} from "@/components/ui/item";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { IconCheck, IconPhoto } from "@tabler/icons-react";
import { MoreVerticalIcon } from "lucide-react";
import { useContext, useState, useEffect } from "react";
import { Separator } from "@/components/ui/separator";
import { Product } from "@/lib/types";
import { downloadCsv, handleAddToClipboard } from "@/lib/utils";

type Filters = {
  query?: string;
  // Category ID
  category?: number;
  trigger?: number;
};

export default function ProductsList({
  selectionMode,
  filters,
  products: baseProducts,
}: {
  selectionMode: boolean;
  filters?: Filters;
  products: Product[];
}) {
  const userPublicDataContext = useContext(UserPublicDataContext);
  const selectedProductsContext = useContext(SelectedProductsContext);

  const [showAlertDialog, setShowAlertDialog] = useState<boolean>(false);

  const [displayedProducts, setDisplayedProducts] = useState<Product[]>(
    baseProducts ?? []
  );

  useEffect(() => {
    if (!selectedProductsContext || !userPublicDataContext) return;

    if (baseProducts.length === 0) {
      setDisplayedProducts([]);
      return;
    }

    if (!filters) {
      setDisplayedProducts(baseProducts);
      return;
    }

    const { query = "", category = undefined } = filters;
    const q = query.trim().toLowerCase();

    const filtered = baseProducts.filter((product) => {
      // if (!product.name) return false;

      const matchName = q ? product.name.toLowerCase().includes(q) : true;
      const matchCategory = category ? product.category_id === category : true;
      return matchName && matchCategory;
    });

    setDisplayedProducts(filtered);
  }, [filters?.trigger, filters?.query, filters?.category]);

  if (!selectedProductsContext || !userPublicDataContext) return null;

  const { userPublicData } = userPublicDataContext;
  const { selectedProducts, setSelectedProducts } = selectedProductsContext;

  const { status } = userPublicData ?? {};

  const handleEditProduct = (id: number) => {
    // Implement edit product logic here
    alert(`Edit product with ID ${id} needs to be implemented.`);
  };

  const handleCopyID = (id: number) => {
    handleAddToClipboard(id.toString()).then(() => {
      setShowAlertDialog(true);
    });
  };

  return (
    <>
      <ItemGroup className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full">
        {displayedProducts.map((product, index) => {
          const isActive = selectedProducts.some(
            (productB) => productB.id === product.id
          );

          const {
            id,
            name,
            category_id,
            category_name,
            description,
            // quantity,
            borrowed_items,
            damaged_items,
            available_items,
          } = product;

          const toggleSelectItem = () => {
            if (selectionMode) {
              if (isActive) {
                // Remove item from selection
                setSelectedProducts((prev) =>
                  prev.filter((item) => item.id !== id)
                );
              } else {
                // Add item with default quantity 1
                setSelectedProducts((prev) => [...prev, { id, quantity: 1 }]);
              }
            }
          };

          return (
            <Item
              key={index}
              variant="outline"
              className={`items-start flex content-start relative ${
                selectionMode && "cursor-pointer"
              }`}
              onClick={toggleSelectItem}
            >
              <ItemHeader className="">
                {/* <Image
                src={product.image}
                alt={product.name}
                width={128}
                height={128}
                className="aspect-square w-full rounded-sm object-cover"
              /> */}
                <div className="aspect-3/2 w-full rounded-sm object-cover bg-accent flex items-center justify-center">
                  <IconPhoto
                    color="var(--sidebar-ring)"
                    size={50}
                    stroke={1.5}
                  />
                </div>
              </ItemHeader>

              <ItemContent className="h-fit">
                <ItemTitle className="text-xl font-semibold leading-6">
                  {name}
                </ItemTitle>
                <Badge className="mt-1" variant="outline">
                  {category_name}
                </Badge>
                <ItemDescription className="line-clamp-4 mt-2">
                  {description}
                </ItemDescription>
                <ul className="mt-2 flex flex-col gap-0.5">
                  <li className="mb-1.5">
                    <Separator />
                  </li>
                  {status == "manager" ? (
                    <>
                      <li className="">
                        <span className="font-medium">
                          Disponible{available_items == 1 ? "" : "s"} :
                        </span>{" "}
                        <span className="text-green-500">
                          {available_items}
                        </span>
                      </li>
                      <li className="">
                        <span className="font-medium">
                          Emprunté{(borrowed_items ?? 0) == 1 ? "" : "s"} :
                        </span>{" "}
                        <span className="text-orange-400">
                          {borrowed_items}
                        </span>
                      </li>
                      <li className="">
                        <span className="font-medium">
                          Endommagé{(damaged_items ?? 0) == 1 ? "" : "s"} :
                        </span>{" "}
                        <span className="text-red-500">{damaged_items}</span>
                      </li>
                      <li className="my-1.5">
                        <Separator />
                      </li>
                      <li className="">
                        <span className="font-medium">Total :</span>{" "}
                        {(available_items ?? 0) +
                          (borrowed_items ?? 0) +
                          (damaged_items ?? 0)}
                      </li>
                    </>
                  ) : (
                    <li className="">
                      <span className="font-medium">
                        Disponible{(available_items ?? 0) == 1 ? "" : "s"} :
                      </span>{" "}
                      <span className="text-green-500">{available_items}</span>
                    </li>
                  )}
                </ul>
              </ItemContent>

              {selectionMode && (
                <div className="absolute top-2 right-2 bg-white p-[1.5px] border-[1.5px] border-blue-500 rounded-full">
                  <div
                    className={`${
                      isActive && "bg-blue-500"
                    } rounded-full flex items-center justify-center p-[2px]`}
                  >
                    <IconCheck className="size-4" color="white" />
                  </div>
                </div>
              )}

              {status == "manager" && (
                <div className="absolute top-2 right-2 cursor-pointer">
                  <DropdownMenu modal={false}>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="outline"
                        aria-label="Open menu"
                        size="icon-sm"
                      >
                        <MoreVerticalIcon />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      className="w-40 **:leading-4"
                      align="end"
                    >
                      <DropdownMenuLabel className="leading-4.5!">
                        Actions sur {name}
                      </DropdownMenuLabel>
                      <DropdownMenuGroup>
                        <DropdownMenuItem
                          onSelect={() => handleEditProduct(id)}
                        >
                          Modifier
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => handleCopyID(id)}>
                          Copier l&apos;Identifiant
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onSelect={() =>
                            downloadCsv([product], "product_" + id)
                          }
                        >
                          Exporter au format .csv
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              )}
            </Item>
          );
        })}
      </ItemGroup>

      {/* ID alert dialog */}
      <AlertDialog open={showAlertDialog} onOpenChange={setShowAlertDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Identifiant Copié !</AlertDialogTitle>
            <AlertDialogDescription>
              Vous pouvez dès maintenant coller l&apos;identifiant où vous le
              souhaitez.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction>Continuer</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
