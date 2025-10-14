import { CategoryCombobox } from "@/components/category-combobox";
import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import ProductsList from "@/components/lists/products/ProductsList";
import { SearchForm } from "@/components/search-form";
import { SectionCards } from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { IconSelect } from "@tabler/icons-react";

export default function Page() {
  return (
    <>
      <SiteHeader />
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="dashboard-x-padding flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            {/* Header with search bar and category selector  */}
            <div className="flex gap-5">
              <SearchForm />
              <CategoryCombobox />
            </div>

            <ProductsList />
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
