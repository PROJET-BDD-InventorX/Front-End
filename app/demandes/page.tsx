"use client";

import { SectionCards } from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useContext, useEffect, useState } from "react";
import { UserPublicDataContext } from "../providers";
import { Spinner } from "@/components/ui/spinner";
import TextInfo from "@/components/info/TextInfo";
import { Loan, ProductItem } from "@/lib/types";
import { loans } from "@/lib/data";
import { DataTable } from "./products-table";
import { Separator } from "@/components/ui/separator";

export default function Page() {
  const userPublicDataContext = useContext(UserPublicDataContext);

  if (!userPublicDataContext)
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
                    <CardTitle>Page de Demandes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Vous pouvez traiter ici les différentes demandes des
                      étudiants.
                    </p>
                  </CardContent>
                </Card>
              </SectionCards>
            </div>
          </div>
        </div>
      </>
    );

  const { userPublicData } = userPublicDataContext;

  const { status } = userPublicData ?? {};

  const [data, setData] = useState<Loan[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [actualLoanIndex, setActualLoanIndex] = useState<number | null>(null);
  const [actualLoanProducts, setActualLoanProducts] = useState<
    ProductItem[] | null
  >(null);

  useEffect(() => {
    setData(loans);
    setActualLoanIndex(0);
  }, []);

  useEffect(() => {
    setLoading(true);
    const products: ProductItem[] = [
      {
        name: "Produit A",
        category: "Microcontroleur",
        description: "Description of product A",
        quantity: 2,
        image: null,
        id: 1,
      },
    ];

    setActualLoanProducts(products);

    setTimeout(() => {
      setLoading(false);
    }, 500);
  }, [actualLoanIndex]);

  return (
    <>
      <SiteHeader />
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="dashboard-x-padding flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <TextInfo
              title="Informations de la page de Demandes"
              text="Traitez ici les différentes demandes des étudiants."
            />

            <Card className="@container/card">
              <CardHeader>
                <CardTitle>
                  Demande {(actualLoanIndex ?? 0) + 1} sur {data.length}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {loading && <Spinner className="mx-auto" />}

                <Separator className="my-5" />

                <p className="">{data?.length} éléments</p>
                <DataTable data={actualLoanProducts} />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
