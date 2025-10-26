import { SelectedProductsContext } from "@/app/providers";
import { Badge } from "@/components/ui/badge";

import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemHeader,
  ItemTitle,
} from "@/components/ui/item";
import { Spinner } from "@/components/ui/spinner";
import { products } from "@/lib/data";
import { IconCheck } from "@tabler/icons-react";
import { useContext } from "react";

export default function ProductsList({
  selectionMode,
}: {
  selectionMode: boolean;
}) {
  const selectedProductsContext = useContext(SelectedProductsContext);
  if (!selectedProductsContext) {
    return (
      <>
        <Spinner />
      </>
    );
  }
  const { selectedProducts, setSelectedProducts } = selectedProductsContext;

  return (
    <ul className="w-full">
      <ItemGroup className="grid grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((product, index) => {
          const isActive = selectedProducts.some(
            (productB) => productB.id === product.id
          );

          const { id, name, category, description, quantity } = product;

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
                  {category}
                </Badge>
                <ItemDescription className="line-clamp-4 mt-2">
                  {description}
                </ItemDescription>
                <ul className="mt-1 flex flex-col gap-1">
                  <li>
                    <span className="font-medium">Disponibles :</span>{" "}
                    {quantity}
                  </li>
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
            </Item>
          );
        })}
      </ItemGroup>
    </ul>
  );
}
