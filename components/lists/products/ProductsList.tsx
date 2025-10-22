import { Badge } from "@/components/ui/badge";

import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemHeader,
  ItemTitle,
} from "@/components/ui/item";
import { products } from "@/lib/data";
import { Dispatch, SetStateAction } from "react";

export default function ProductsList({
  selectedItems,
  setSelectedItems,
  selectionMode,
}: {
  selectedItems: number[];
  setSelectedItems: Dispatch<SetStateAction<number[]>>;
  selectionMode: boolean;
}) {
  return (
    <ul className="w-full">
      <ItemGroup className="grid grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((product, index) => {
          const isActive = selectedItems.includes(product.id);

          return (
            <Item
              key={index}
              variant="outline"
              className="items-start flex content-start relative"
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
                  {product.name}
                </ItemTitle>
                <Badge className="mt-1" variant="outline">
                  {product.category}
                </Badge>
                <ItemDescription className="line-clamp-4 mt-2">
                  {product.description}
                </ItemDescription>
                <ul className="mt-1 flex flex-col gap-1">
                  <li>
                    <span className="font-medium">Disponibles :</span>{" "}
                    {product.quantity}
                  </li>
                </ul>
              </ItemContent>
              {selectionMode && (
                <div className="absolute bg-blue-500 rounded h-10 w-10 top-0 right-0">
                  {isActive && <p>ACTIF</p>}
                </div>
              )}
            </Item>
          );
        })}
      </ItemGroup>
    </ul>
  );
}
