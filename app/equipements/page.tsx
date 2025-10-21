"use client";

import { CategoryCombobox } from "@/components/category-combobox";
import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import ProductsList from "@/components/lists/products/ProductsList";
import { SearchForm } from "@/components/search-form";
import { SectionCards } from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { IconSelect } from "@tabler/icons-react";
import { useContext } from "react";
import { CurrentProjectIDContext } from "../providers";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function Page() {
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
                      Chercher
                    </Button>
                    {/* <Search className="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none" /> */}
                  </div>
                  <Separator orientation="vertical" />
                  <CategoryCombobox />
                </div>

                <ProductsList />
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
      <div className="flex items-center justify-center w-full">
        <div className="flex gap-5 bottom-15 fixed">
          <Button variant="default" className="text-md" size="lg">
            <IconSelect stroke={2.5} />
            Sélectionner
          </Button>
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
  );
}
