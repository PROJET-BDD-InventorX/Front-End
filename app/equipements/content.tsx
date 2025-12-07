"use client";

import { CategoryCombobox } from "@/components/category-combobox";
import ProductsList from "@/components/lists/products/ProductsList";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { IconColorPicker, IconSend, IconX } from "@tabler/icons-react";
import { useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CurrentProjectIDContext,
  SelectedProductsContext,
  UserPublicDataContext,
} from "../providers";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { SectionCards } from "@/components/section-cards";
import {
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Category, Product } from "@/lib/types";

type Data = {
  products: Product[];
  categories: Category[];
};

export default function Page({ data }: { data: Data }) {
  const userPublicDataContext = useContext(UserPublicDataContext);
  const currentProjectIDContext = useContext(CurrentProjectIDContext);
  const selectedProductsContext = useContext(SelectedProductsContext);

  if (
    !currentProjectIDContext ||
    !selectedProductsContext ||
    !userPublicDataContext
  )
    return (
      <>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="dashboard-x-padding flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <Spinner className="self-center" />
              <SectionCards>
                <Card className="@container/card">
                  <CardHeader>
                    <CardTitle>Page d'Équipements</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Vous verrez ici les différentes produits qu'il est
                      possible d'emprunter.
                    </p>
                  </CardContent>
                </Card>
              </SectionCards>
            </div>
          </div>
        </div>
      </>
    );

  const [selectionMode, setSelectionMode] = useState<boolean>(false);

  const [searchQuery, setSearchQuery] = useState<string>("");
  // Category ID de la catégorie sélectionnée
  const [selectedCategory, setSelectedCategory] = useState<number | undefined>(
    undefined
  );
  const [filteredProductsTrigger, setFilteredProductsTrigger] =
    useState<number>(0);

  const { userPublicData } = userPublicDataContext;
  const { currentProjectID } = currentProjectIDContext;
  const { selectedProducts, setSelectedProducts } = selectedProductsContext;
  const router = useRouter();

  const { status } = userPublicData ?? {};

  const toggleSelectionMode = () => {
    if (selectionMode) {
      setSelectedProducts([]);
    }
    setSelectionMode((prev) => !prev);
  };

  const handleNavigateToSendRequest = () => {
    const idsParam = selectedProducts.map((p) => p.id).join(",");
    const url = `/equipements/envoi-de-la-demande?ids=${idsParam}&project=${currentProjectID}`;
    window.open(url, "_blank");
  };

  return (
    <>
      <SiteHeader
        dropdownMenuContent={
          status == "manager" && (
            <>
              <DropdownMenuLabel className="leading-4.5!">
                Actions sur les Équipements
              </DropdownMenuLabel>
              <DropdownMenuGroup>
                <DropdownMenuItem onSelect={() => null}>
                  Exporter au Format .csv
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </>
          )
        }
      />
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="dashboard-x-padding flex h-full flex-col gap-4 py-4 md:gap-6 md:py-6">
            {status == "manager" || currentProjectID ? (
              <>
                {/* Header with search bar and category selector  */}
                <div className="flex gap-5 w-full">
                  {/* <SearchForm /> */}
                  <div className="flex w-full max-w-sm items-center gap-2 relative">
                    <Input
                      className="pl-10"
                      type="search"
                      enterKeyHint="search"
                      placeholder="Matériel"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          // trigger filter
                          setFilteredProductsTrigger((n) => n + 1);
                        }
                      }}
                    />
                    <Search
                      size={20}
                      className="absolute left-3 pointer-events-none opacity-50"
                    />
                  </div>
                  <CategoryCombobox
                    selectedCategory={selectedCategory}
                    onChange={setSelectedCategory}
                    categories={data.categories}
                  />
                </div>

                <ProductsList
                  products={data.products}
                  selectionMode={selectionMode}
                  filters={{
                    query: searchQuery,
                    category: selectedCategory,
                    trigger: filteredProductsTrigger,
                  }}
                />
              </>
            ) : (
              <SectionCards>
                <Card className="@container/card">
                  <CardHeader>
                    <CardTitle>Désolé</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Vous devez sélectionner un projet dans la barre de menu
                      avant de continuer !
                    </p>
                    <p className="text-muted-foreground mt-2">
                      Vous trouvez que ce message ne devrait pas s'afficher ?
                      Essayez de&nbsp;
                      <button
                        onClick={() => window.location.reload()}
                        className="underline text-blue-600 hover:text-blue-800 cursor-pointer"
                      >
                        rafraîchir la page
                      </button>
                      .
                    </p>
                  </CardContent>
                </Card>
              </SectionCards>
            )}
          </div>
        </div>
      </div>

      {/* Action Buttons in foreground */}
      {status == "manager" ||
        (currentProjectID && (
          <>
            <div className="flex items-center justify-center w-full">
              <div className="flex gap-5 bottom-15 fixed items-center">
                {selectionMode ? (
                  <>
                    {/* <Badge variant={"default"} className="">
                    {selectedItems.length} éléments sélectionnés
                  </Badge> */}
                    <Button variant={"noAction"} size={"sm"}>
                      {selectedProducts ? selectedProducts.length : 0} éléments
                      sélectionnés
                    </Button>
                    <Button
                      onClick={toggleSelectionMode}
                      variant="outline"
                      className="text-md"
                    >
                      <IconX className="size-5" />
                      Annuler
                    </Button>
                    {selectedProducts && selectedProducts.length > 0 && (
                      <Button
                        variant="outline"
                        className="text-md"
                        onClick={handleNavigateToSendRequest}
                      >
                        {/* <a
                          target="_blank"
                          rel="noopener noreferrer"
                          href={"/equipements/envoi-de-la-demande"}
                          onClick={() => {
                            setSelectionMode(false);
                          }}
                        >
                          <IconSend className="size-5" />
                          Demander
                        </a> */}
                        <IconSend className="size-5" />
                        Demander
                      </Button>
                    )}
                  </>
                ) : (
                  <>
                    <Button
                      onClick={toggleSelectionMode}
                      variant="default"
                      className="text-md"
                      // size="lg"
                    >
                      <IconColorPicker className="size-5" />
                      Sélectionner
                    </Button>
                  </>
                )}
              </div>
            </div>
          </>
        ))}
    </>
  );
}
