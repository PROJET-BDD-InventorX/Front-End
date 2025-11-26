"use client";

import { CategoryCombobox } from "@/components/category-combobox";
import ProductsList from "@/components/lists/products/ProductsList";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { IconColorPicker, IconSend, IconX } from "@tabler/icons-react";
import { useContext, useState } from "react";
import {
  CurrentProjectIDContext,
  SelectedProductsContext,
  UserPublicDataContext,
} from "../providers";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { SectionCards } from "@/components/section-cards";

export default function Page() {
  const [selectionMode, setSelectionMode] = useState<boolean>(false);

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
              <Spinner />
            </div>
          </div>
        </div>
      </>
    );

  const { userPublicData } = userPublicDataContext;
  const { currentProjectID, setCurrentProjectID } = currentProjectIDContext;
  const { selectedProducts, setSelectedProducts } = selectedProductsContext;

  const { status } = userPublicData ?? {};

  const toggleSelectionMode = () => {
    if (selectionMode) {
      setSelectedProducts([]);
    }
    setSelectionMode((prev) => !prev);
  };

  return (
    <>
      <SiteHeader />
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="dashboard-x-padding flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            {status === "manager" || currentProjectID ? (
              <>
                {/* Header with search bar and category selector  */}
                <div className="flex gap-5 w-full">
                  {/* <SearchForm /> */}
                  <div className="flex w-full max-w-sm items-center gap-2 relative">
                    {/* <Input
                      type="search"
                      enterKeyHint="search"
                      placeholder="Matériel"
                      className="pl-8"
                    /> */}
                    <Input
                      type="search"
                      enterKeyHint="search"
                      placeholder="Matériel"
                    />
                    <Button type="submit" variant="outline">
                      <Search className="pointer-events-none opacity-50" />
                    </Button>
                    {/* <Search className="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none" /> */}
                  </div>
                  <Separator orientation="vertical" />
                  <CategoryCombobox />
                </div>

                <ProductsList selectionMode={selectionMode} />
              </>
            ) : (
              <SectionCards>
                <Card className="@container/card">
                  <CardHeader>
                    <CardTitle>Désolé</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground max-w-2xl">
                      Vous devez sélectionner un projet dans la barre de menu
                      avant de continuer !
                    </p>
                  </CardContent>
                </Card>
              </SectionCards>
            )}
          </div>
        </div>
      </div>

      {/* Action Buttons in foreground */}
      {status === "manager" ||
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
                      <Button asChild variant="outline" className="text-md">
                        <a
                          target="_blank"
                          rel="noopener noreferrer"
                          href={"/equipements/envoi-de-la-demande"}
                          onClick={() => {
                            setSelectionMode(false);
                          }}
                        >
                          <IconSend className="size-5" />
                          Demander
                        </a>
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
