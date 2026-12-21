"use client";

import { SectionCards } from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useContext, useEffect, useState } from "react";
import { UserPublicDataContext } from "../providers";
import { Spinner } from "@/components/ui/spinner";
import TextInfo from "@/components/info/TextInfo";
import { Loan, Product } from "@/lib/types";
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
import { reviewRequest } from "@/lib/django/requests";
import { downloadCsv } from "@/lib/utils";

// baseData contient la liste des emprunts à afficher, récupérés depuis le serveur dans page.tsx
// On les stocke dans un état local "data" pour pouvoir les modifier (valider/refuser des demandes -> les supprimer ou non des données affichées)
// On gère aussi l'index de l'emprunt actuellement affiché (actualLoanIndex) pour pouvoir naviguer entre les différentes demandes
// On gère aussi le chargement des produits de l'emprunt actuellement affiché (actualLoanProducts) et la date de retour modifiable (actualLoanReturnDate)
//  -> Car nous devons charger les produits à part et permettre de modifier la date de retour avant validation (donc la garder en mémoire)

export default function Page({ data: baseData }: { data: { loans: Loan[] } }) {
  const userPublicDataContext = useContext(UserPublicDataContext);

  const { loans } = baseData;

  const [data, setData] = useState<Loan[]>(loans ?? []);

  const [loading, setLoading] = useState<boolean>(true);
  const [requestLoading, setRequestLoading] = useState<boolean>(false);

  const [actualLoanIndex, setActualLoanIndex] = useState<number>(0);
  const [actualLoanProducts, setActualLoanProducts] = useState<
    Product[] | null
  >(null);
  const [actualLoanStartDate, setActualLoanStartDate] = useState<string>(
    new Date().toISOString().split("T")[0]
  );
  const [actualLoanEndDate, setActualLoanEndDate] = useState<string>(
    new Date().toISOString().split("T")[0]
  );
  const [actualLoanProjectDescription, setActualLoanProjectDescription] =
    useState<string>("");
  const [actualLoanComment, setActualLoanComment] = useState<string>("");

  useEffect(() => {
    if (!userPublicDataContext) return;
    console.log("Actual loan products updated:", actualLoanProducts);
  }, [actualLoanProducts]);

  useEffect(() => {
    if (!userPublicDataContext) return;

    setLoading(true);
    setActualLoanProducts(null);

    const abortController = new AbortController();

    if (actualLoanIndex !== null && data[actualLoanIndex]) {
      setActualLoanComment("");
      getData(abortController.signal)
        .then(() => {
          setLoading(false);
        })
        .catch((error) => {
          if (error.name === "AbortError") {
            console.log("Fetch annulé");
          } else {
            alert("Erreur lors du chargement : " + error.message);
            setLoading(false);
          }
        });
    }

    return () => {
      abortController.abort();
    };
  }, [actualLoanIndex, data.length]);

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

  const getData = async (signal: AbortSignal) => {
    const actualLoan = data[actualLoanIndex];
    const { id } = actualLoan;

    // Appel direct à l'API depuis le client pour supporter AbortSignal
    const response = await fetch(`/api/loans/${id}`, { signal });
    if (!response.ok) {
      throw new Error("Erreur lors du chargement de l'emprunt");
    }
    const loan: Loan = await response.json();

    const { items, wished_end_date, wished_start_date, description_projet } =
      loan;

    setActualLoanProducts(items);
    setActualLoanStartDate(
      (typeof wished_start_date === "string"
        ? wished_start_date
        : wished_start_date?.toISOString()
      )?.slice(0, 10) || new Date().toISOString().slice(0, 10)
    );
    setActualLoanEndDate(
      (typeof wished_end_date === "string"
        ? wished_end_date
        : wished_end_date?.toISOString()
      )?.slice(0, 10) || new Date().toISOString().slice(0, 10)
    );
    setActualLoanProjectDescription(description_projet || "");
  };

  const handleGoForward = () => {
    if (actualLoanIndex === data.length - 1) return;
    setActualLoanIndex((prev) => (prev ?? 0) + 1);
  };

  const handleGoBackward = () => {
    if (actualLoanIndex === null || actualLoanIndex === 0) return;
    setActualLoanIndex((prev) => (prev ?? 0) - 1);
  };

  const handleRemoveLoanFromList = () => {
    setData((prev) => prev.filter((_, i) => i !== (actualLoanIndex ?? 0)));
    if (actualLoanIndex === data.length - 1) {
      setActualLoanIndex((prev) => (prev ? prev - 1 : 0));
    }
  };

  const handleRefuse = async () => {
    setRequestLoading(true);
    await reviewRequest({
      id: data[actualLoanIndex].id,
      data: {
        decision: "denied",
        comment: actualLoanComment.length > 0 ? actualLoanComment : null,
        // start_date: new Date(actualLoanStartDate),
        // end_date: new Date(actualLoanEndDate),
      },
    })
      .then(() => {
        handleRemoveLoanFromList();
      })
      .catch((error) => {
        alert(error);
      });
    setRequestLoading(false);
  };

  const handleValidate = async () => {
    // console.log(
    //   actualLoanProducts?.map((product) => ({
    //     id: product.id,
    //     quantity: product.quantity,
    //   }))
    // );
    setRequestLoading(true);
    await reviewRequest({
      id: data[actualLoanIndex].id,
      data: {
        decision: "validated",
        comment: actualLoanComment.length > 0 ? actualLoanComment : null,
        start_date: new Date(actualLoanStartDate),
        end_date: new Date(actualLoanEndDate),
        items_update: actualLoanProducts?.map((product) => ({
          id: product.id,
          quantity: product.quantity,
        })),
      },
    })
      .then(() => {
        handleRemoveLoanFromList();
      })
      .catch((error) => {
        alert(error);
      });
    setRequestLoading(false);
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
                <Card
                  className={`@container/card ${
                    requestLoading && "opacity-50"
                  }`}
                >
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
                        <DropdownMenuGroup>
                          <DropdownMenuItem
                            onSelect={() => {
                              downloadCsv(
                                [data[actualLoanIndex]],
                                "loan-" + data[actualLoanIndex].id
                              );
                              setTimeout(() => {
                                if (actualLoanProducts) {
                                  downloadCsv(
                                    actualLoanProducts,
                                    "loan-" +
                                      data[actualLoanIndex].id +
                                      "-items"
                                  );
                                }
                              }, 200);
                            }}
                          >
                            Exporter au format .csv
                          </DropdownMenuItem>
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </CardHeader>
                  <CardContent>
                    <ul>
                      {/* <li>
                        <span className="text-lg font-medium">Statut :</span>{" "}
                        <StatusBadge
                          status={data[actualLoanIndex].request_status}
                        />
                      </li> */}
                      <li>
                        <span className="text-lg font-medium">Projet :</span>{" "}
                        <span className="text-muted-foreground">
                          {data[actualLoanIndex].project_title}
                          {!loading &&
                            " (" + actualLoanProjectDescription + ")"}
                        </span>
                      </li>
                      <li>
                        <span className="text-lg font-medium">Cours :</span>{" "}
                        <span className="text-muted-foreground">
                          {data[actualLoanIndex].course_name}
                        </span>
                      </li>
                      <li>
                        <span className="text-lg font-medium">
                          Étudiant à l&apos;origine de la demande :
                        </span>{" "}
                        <span className="text-muted-foreground">
                          {data[actualLoanIndex].student_id}
                        </span>
                      </li>
                      <li>
                        <span className="text-lg font-medium">
                          Identifiant de l&apos;emprunt :
                        </span>{" "}
                        <span className="text-muted-foreground">
                          {data[actualLoanIndex].id}
                        </span>
                      </li>
                      {/* <li>
                        <span className="text-lg font-medium">
                          Étudiant chef du groupe :
                        </span>{" "}
                        {data[actualLoanIndex ?? 0]?.projectManagerID}
                      </li> */}
                      <li>
                        <span className="text-lg font-medium">
                          Date de création :
                        </span>{" "}
                        <span className="text-muted-foreground">
                          {moment(data[actualLoanIndex].creation_date).format(
                            "L"
                          )}
                        </span>
                      </li>
                      {!loading && (
                        <>
                          <li>
                            <span className="text-lg font-medium">
                              Date de début :
                            </span>
                            {(() => {
                              return (
                                <input
                                  type="date"
                                  value={actualLoanStartDate}
                                  onChange={(e) => {
                                    const v = e.target.value;
                                    setActualLoanStartDate(v);
                                  }}
                                  className="border px-1.5 py-0.5 rounded ml-2 mt-1"
                                  aria-label="Échéance"
                                />
                              );
                            })()}
                          </li>
                          <li>
                            <span className="text-lg font-medium">
                              Date de fin :
                            </span>
                            {(() => {
                              return (
                                <input
                                  type="date"
                                  value={actualLoanEndDate}
                                  onChange={(e) => {
                                    const v = e.target.value;
                                    setActualLoanEndDate(v);
                                  }}
                                  className="border px-1.5 py-0.5 rounded ml-2 mt-1"
                                  aria-label="Échéance"
                                />
                              );
                            })()}
                          </li>
                        </>
                      )}
                    </ul>

                    <Separator className="my-5" />

                    {actualLoanProducts?.filter((_) => _.quantity) && (
                      <h3 className="font-medium text-lg mb-2">
                        {
                          actualLoanProducts?.filter((_) => _.quantity !== 0)
                            .length
                        }{" "}
                        équipement
                        {actualLoanProducts?.filter((_) => _.quantity !== 0)
                          .length == 1
                          ? ""
                          : "s"}
                      </h3>
                    )}

                    {loading ? (
                      <Spinner className="mx-auto" />
                    ) : (
                      actualLoanProducts?.filter((_) => _.quantity !== 0) &&
                      actualLoanProducts?.filter((_) => _.quantity !== 0)
                        .length > 0 && (
                        <DataTable
                          setActualLoanProducts={setActualLoanProducts}
                          data={actualLoanProducts}
                        />
                      )
                    )}

                    <Separator className="my-5" />

                    <h3 className="font-medium text-lg mb-2">
                      Commentaire (facultatif)
                    </h3>
                    <textarea
                      value={actualLoanComment}
                      onChange={(e) => setActualLoanComment(e.target.value)}
                      className="w-full border rounded px-3 py-2 min-h-24"
                      placeholder="Ajoutez un commentaire..."
                    />
                  </CardContent>
                </Card>
              </>
            )}

            {requestLoading && (
              <div className="fixed bottom-[45vh] self-center">
                <Spinner className="size-7" />
              </div>
            )}

            {data.length > 0 && (
              <div className="fixed bottom-10 self-center flex gap-2 items-center">
                <Button
                  variant="outline"
                  size={"sm"}
                  onClick={handleGoBackward}
                  disabled={
                    actualLoanIndex === null ||
                    actualLoanIndex <= 0 ||
                    requestLoading
                  }
                >
                  <MoveLeftIcon />
                </Button>
                <Button
                  disabled={requestLoading || loading}
                  onClick={handleRefuse}
                  variant={"destructive"}
                >
                  Refuser
                </Button>
                {/* <Button onClick={handleRefuse} variant={"destructive"}>
                  Uniquement envoyer le commentaire
                </Button> */}
                <Button
                  disabled={requestLoading || loading}
                  onClick={handleValidate}
                  variant={"validate"}
                >
                  Valider
                </Button>
                <Button
                  variant="outline"
                  size={"sm"}
                  onClick={handleGoForward}
                  disabled={
                    actualLoanIndex === null ||
                    actualLoanIndex === data.length - 1 ||
                    requestLoading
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
