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
import { notFound } from "next/navigation";
import { downloadCsv } from "@/lib/utils";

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
  const [actualLoanReturnDate, setActualLoanReturnDate] = useState<string>(
    new Date().toISOString().split("T")[0]
  );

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
      setActualLoanReturnDate(
        data[actualLoanIndex ?? 0]?.returnDate?.toISOString().split("T")[0] ||
          new Date().toISOString().split("T")[0]
      );
      setLoading(false);
    }, 500);
  }, [actualLoanIndex]);

  const handleGoForward = () => {
    if (actualLoanIndex === data.length - 1) return;
    setActualLoanIndex((prev) => (prev ?? 0) + 1);
  };

  const handleGoBackward = () => {
    if (actualLoanIndex === null || actualLoanIndex === 0) return;
    setActualLoanIndex((prev) => (prev ?? 0) - 1);
  };

  const handleAfterValidateAndRefuse = () => {
    setData((prev) => prev.filter((_, i) => i !== (actualLoanIndex ?? 0)));
    if (actualLoanIndex === data.length - 1) {
      setActualLoanIndex((prev) => (prev ? prev - 1 : 0));
    }
  };

  const handleRefuse = () => {
    handleAfterValidateAndRefuse();
  };

  const handleValidate = () => {
    handleAfterValidateAndRefuse();
  };

  if (status == undefined)
    return (
      <>
        <div className="h-screen w-screen flex">
          <Spinner className="mx-auto my-auto size-8" />
        </div>
      </>
    );

  if (status !== "manager") return notFound();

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

            {data.length === 0 ? (
              <p className="font-medium">Aucune demande en attente</p>
            ) : (
              <>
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
                            Exporter au format .csv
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
                        <span className="text-lg font-medium">Échéance :</span>
                        {(() => {
                          return (
                            <input
                              type="date"
                              value={actualLoanReturnDate}
                              onChange={(e) => {
                                const v = e.target.value;
                                setActualLoanReturnDate(v);
                              }}
                              className="border px-1.5 py-0.5 rounded ml-2 mt-1"
                              aria-label="Échéance"
                            />
                          );
                        })()}
                      </li>
                    </ul>

                    <Separator className="my-5" />

                    {actualLoanProducts && (
                      <p className="font-medium text-lg mb-2">
                        {actualLoanProducts.length} élément
                        {actualLoanProducts.length == 1 ? "" : "s"}
                      </p>
                    )}

                    {loading ? (
                      <Spinner className="mx-auto" />
                    ) : (
                      actualLoanProducts &&
                      actualLoanProducts?.length > 0 && (
                        <DataTable
                          setActualLoanProducts={setActualLoanProducts}
                          data={actualLoanProducts}
                        />
                      )
                    )}
                  </CardContent>
                </Card>
              </>
            )}

            {data.length > 0 && (
              <div className="absolute bottom-10 self-center flex gap-2 items-center">
                <Button
                  variant="outline"
                  size={"sm"}
                  onClick={handleGoBackward}
                  disabled={actualLoanIndex === null || actualLoanIndex <= 0}
                >
                  <MoveLeftIcon />
                </Button>
                <Button onClick={handleRefuse} variant={"destructive"}>
                  Refuser
                </Button>
                <Button onClick={handleValidate} variant={"validate"}>
                  Valider
                </Button>
                <Button
                  variant="outline"
                  size={"sm"}
                  onClick={handleGoForward}
                  disabled={
                    actualLoanIndex === null ||
                    actualLoanIndex === data.length - 1
                  }
                >
                  <MoveRightIcon />
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
