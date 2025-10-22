"use client";

import { CategoryCombobox } from "@/components/category-combobox";
import ProductsList from "@/components/lists/products/ProductsList";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import {
  IconColorPicker,
  IconSelect,
  IconSend,
  IconX,
} from "@tabler/icons-react";
import { useContext, useState } from "react";
import { CurrentProjectIDContext } from "../providers";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ProductItem } from "@/lib/types";

export default function Page() {
  const [selectionMode, setSelectionMode] = useState<boolean>(false);
  const [selectedItems, setSelectedItems] = useState<number[]>([]);

  const toggleSelectionMode = () => {
    setSelectionMode((prev) => !prev);
    setSelectedItems([]);
  };

  const context = useContext(CurrentProjectIDContext);

  if (!context)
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

  const { currentProjectID, setCurrentProjectID } = context;

  return (
    <>
      <SiteHeader />
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="dashboard-x-padding flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            {currentProjectID ? (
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

                <ProductsList
                  selectedItems={selectedItems}
                  setSelectedItems={setSelectedItems}
                  selectionMode={selectionMode}
                />
              </>
            ) : (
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
            )}
          </div>
        </div>
      </div>

      {/* Action Buttons in foreground */}
      {currentProjectID && (
        <>
          <div className="flex items-center justify-center w-full">
            <div className="flex gap-5 bottom-15 fixed items-center">
              {selectionMode ? (
                <>
                  {/* <Badge variant={"default"} className="">
                    {selectedItems.length} éléments sélectionnés
                  </Badge> */}
                  <Button variant={"noAction"} size={"sm"}>
                    {selectedItems.length} éléments sélectionnés
                  </Button>
                  <Button
                    onClick={toggleSelectionMode}
                    variant="outline"
                    className="text-md"
                  >
                    <IconX className="size-5" />
                    Annuler
                  </Button>
                  {selectedItems.length > 0 && (
                    <Button
                      onClick={toggleSelectionMode}
                      variant="outline"
                      className="text-md"
                    >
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
            {/* <div className="flex gap-5 bottom-15 fixed">
          <Button
            variant="secondary"
            className="text-lg shadow-xl bg-border"
            size="lg"
          >
            <IconSelect stroke={2.5} />
            Sélectionner
          </Button>
        </div> */}
          </div>
        </>
      )}
    </>
  );
}
