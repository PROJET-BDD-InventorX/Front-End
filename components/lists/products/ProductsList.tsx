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
import { Spinner } from "@/components/ui/spinner";
import { IconCheck } from "@tabler/icons-react";
import { MoreVerticalIcon } from "lucide-react";
import { useContext, useState, useEffect, use } from "react";
import { Separator } from "@/components/ui/separator";
import { Product } from "@/lib/types";

type Filters = {
  query?: string;
  // Category ID
  category?: number;
  trigger?: number;
};

export default function ProductsList({
  selectionMode,
  filters,
}: {
  selectionMode: boolean;
  filters?: Filters;
}) {
  const userPublicDataContext = useContext(UserPublicDataContext);
  const selectedProductsContext = useContext(SelectedProductsContext);

  if (!selectedProductsContext || !userPublicDataContext) {
    return (
      <>
        <Spinner className="self-center" />
      </>
    );
  }

  const { userPublicData } = userPublicDataContext;
  const { selectedProducts, setSelectedProducts } = selectedProductsContext;

  const { status } = userPublicData ?? {};

  const [showAlertDialog, setShowAlertDialog] = useState<boolean>(false);
  const [baseProducts, setBaseProducts] = useState<Product[]>([]);
  const [displayedProducts, setDisplayedProducts] = useState<Product[]>([]);

  const [loading, setLoading] = useState<boolean>(true);

  // Apply filters when trigger changes (or when filters change)
  // Filter effect
  useEffect(() => {
    fetch("/api/items")
      .then((res) => res.json())
      .then((products: Product[]) => {
        setBaseProducts(products);
        setDisplayedProducts(products);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
      });
  }, []);

  useEffect(() => {
    if (!filters) {
      setDisplayedProducts(baseProducts);
      return;
    }

    const { query = "", category = undefined } = filters;
    const q = query.trim().toLowerCase();

    const filtered = baseProducts.filter((product) => {
      const matchName = q ? product.name.toLowerCase().includes(q) : true;
      const matchCategory = category ? product.category_id === category : true;
      return matchName && matchCategory;
    });

    setDisplayedProducts(filtered);
  }, [filters?.trigger, filters?.query, filters?.category]);

  const handleEditProduct = (id: number) => {
    // Implement edit product logic here
    alert(`Edit product with ID ${id} needs to be implemented.`);
  };

  const handleCopyID = (id: number) => {
    navigator.clipboard.writeText(id.toString()).then(() => {
      setShowAlertDialog(true);
    });
  };

  const handleExportCSV = (id: number) => {
    alert("Export to CSV functionality to be implemented.");
  };

  if (loading) return <Spinner className="mx-auto my-auto size-6" />;

  return (
    <>
      <ItemGroup className="grid grid-cols-3 lg:grid-cols-4 gap-4 w-full">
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
                <div className="aspect-3/2 w-full rounded-sm object-cover bg-gray-300"></div>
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
                          Copier l'Identifiant
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => handleExportCSV(id)}>
                          Exporter au Format .csv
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

      <AlertDialog open={showAlertDialog} onOpenChange={setShowAlertDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Identifiant Copié !</AlertDialogTitle>
            <AlertDialogDescription>
              Vous pouvez dès maintenant coller l'identifiant où vous le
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
