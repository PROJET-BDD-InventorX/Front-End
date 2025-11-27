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
import moment from "moment";
import { Button } from "@/components/ui/button";
import { MoreVerticalIcon, MoveLeftIcon, MoveRightIcon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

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
    setActualLoanProducts(null);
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

    setTimeout(() => {
      setActualLoanProducts(products);
      setLoading(false);
    }, 500);
  }, [actualLoanIndex]);

  const handleGoForward = () => {
    setActualLoanIndex((prev) => (prev ?? 0) + 1);
  };

  const handleGoBackward = () => {
    setActualLoanIndex((prev) => (prev ?? 0) - 1);
  };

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

            {/* Card */}
            <Card className="@container/card">
              <CardHeader className="flex justify-between items-center">
                <CardTitle>
                  Demande {(actualLoanIndex ?? 0) + 1} sur {data.length}
                </CardTitle>
                <DropdownMenu modal={false}>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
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
                      Actions sur la Demande
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                      <DropdownMenuItem onSelect={() => null}>
                        Envoyer un Mail au Demandeur
                      </DropdownMenuItem>
                      <DropdownMenuItem onSelect={() => null}>
                        Envoyer un Mail au Chef de Projet
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                      <DropdownMenuItem onSelect={() => null}>
                        Exporter au Format .csv
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                  </DropdownMenuContent>
                </DropdownMenu>
              </CardHeader>
              <CardContent>
                <ul>
                  <li>
                    <span className="text-lg font-medium">Statut :</span>{" "}
                    {data[actualLoanIndex ?? 0]?.status}
                  </li>
                  <li>
                    <span className="text-lg font-medium">Projet :</span>{" "}
                    {data[actualLoanIndex ?? 0]?.project}
                  </li>
                  <li>
                    <span className="text-lg font-medium">
                      Étudiant à l'origine de la demande :
                    </span>{" "}
                    {data[actualLoanIndex ?? 0]?.userID}
                  </li>
                  <li>
                    <span className="text-lg font-medium">
                      Étudiant chef du groupe :
                    </span>{" "}
                    {data[actualLoanIndex ?? 0]?.projectManagerID}
                  </li>
                  <li>
                    <span className="text-lg font-medium">
                      Date de demande :
                    </span>{" "}
                    {moment(data[actualLoanIndex ?? 0]?.sendingDate).format(
                      "L"
                    )}
                  </li>
                  <li>
                    <span className="text-lg font-medium">Échéance :</span>{" "}
                    {moment(data[actualLoanIndex ?? 0]?.returnDate).format("L")}
                  </li>
                </ul>

                <Separator className="my-5" />

                <p className="font-medium text-lg mb-2">
                  {data?.length} éléments
                </p>

                {loading ? (
                  <Spinner className="mx-auto" />
                ) : (
                  <DataTable data={actualLoanProducts} />
                )}
              </CardContent>
            </Card>

            <div className="absolute bottom-10 self-center flex gap-2">
              <Button
                variant="outline"
                // size="icon-lg"
                onClick={handleGoBackward}
                disabled={actualLoanIndex === null || actualLoanIndex <= 0}
              >
                <MoveLeftIcon />
              </Button>
              <Button
                variant="outline"
                // size="icon-lg"
                onClick={handleGoForward}
                disabled={
                  actualLoanIndex === null ||
                  actualLoanIndex === data.length - 1
                }
              >
                <MoveRightIcon />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
