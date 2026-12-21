"use client";

import { SiteHeader } from "@/components/site-header";
import { Spinner } from "@/components/ui/spinner";
import { useContext, useEffect, useState } from "react";
import { notFound, useRouter } from "next/navigation";
import {
  CurrentProjectIDContext,
  SelectedProductsContext,
  UserPublicDataContext,
} from "../../providers";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionCards } from "@/components/section-cards";
import { Product, Project } from "@/lib/types";
import { DataTable } from "./products-table";
import { Button } from "@/components/ui/button";
import { IconSend, IconX } from "@tabler/icons-react";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogDestructive,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import moment from "moment";
import TextError from "@/components/info/TextError";
import { createLoan } from "@/lib/django/loans";

export default function Page() {
  const userPublicDataContext = useContext(UserPublicDataContext);
  const currentProjectIDContext = useContext(CurrentProjectIDContext);
  const selectedProductsContext = useContext(SelectedProductsContext);

  const router = useRouter();

  const [project, setProject] = useState<Project | null>(null);
  const [products, setProducts] = useState<Product[] | null>(null);

  const [showCancelAlert, setShowCancelAlert] = useState(false);

  const [loadingProject, setLoadingProject] = useState<boolean>(true);
  const [loadingProducts, setLoadingProducts] = useState<boolean>(true);

  const [wishedStartDate, setWishedStartDate] = useState<Date | null>(
    new Date()
  );
  const [wishedEndDate, setWishedEndDate] = useState<Date | null>(null);

  const currentProjectID = currentProjectIDContext?.currentProjectID;
  const contextSelectedProducts = selectedProductsContext?.selectedProducts;

  const getProjectData = () => {
    // Get project data
    fetch("/api/projects/" + currentProjectID)
      .then((res) => res.json())
      .then((data: Project) => {
        setProject(data);
        if (data.end_date) {
          setWishedEndDate(new Date(data.end_date));
        }
        setLoadingProject(false);
      });
  };

  useEffect(() => {
    if (!contextSelectedProducts) return;
    // Get products
    fetch(`/api/items?ids=${contextSelectedProducts.map((p) => p.id).join(",")}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoadingProducts(false);
      });
  }, []);

  useEffect(() => {
    if (currentProjectID === undefined) return;
    // When current project ID changes, fetch new project data
    setLoadingProject(true);
    getProjectData();
  }, [currentProjectID]);

  useEffect(() => {
    if (!contextSelectedProducts) return;
    // When selected products change, check if empty
    if (contextSelectedProducts.length === 0) {
      router.replace("/equipements"); // Si le selectedProducts est mis à vide dans une autre fenêtre, on redirige l'utilisateur (sinon on a une liste de tous les produits de la db)
    }
  }, [contextSelectedProducts]);

  if (
    !selectedProductsContext ||
    !currentProjectIDContext ||
    !userPublicDataContext
  ) {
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
                    <CardTitle>Page d&apos;Envoi de la Demande</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Vous verrez ici le récapitulatif de votre demande avant
                      envoi.
                    </p>
                  </CardContent>
                </Card>
              </SectionCards>
            </div>
          </div>
        </div>
      </>
    );
  }

  const { userPublicData } = userPublicDataContext;
  const { selectedProducts, setSelectedProducts } = selectedProductsContext;

  const { status } = userPublicData ?? {};

  const handleShowCancelAlert = () => {
    setShowCancelAlert(true);
  };

  const handleCancel = () => {
    setSelectedProducts([]);

    router.replace("/equipements"); // route de fallback si pas d'historique
  };

  const handleSendRequest = () => {
    createLoan({
      project: currentProjectID!,
      selectedProducts,
      wished_start_date: wishedStartDate ?? new Date(),
      wished_end_date: wishedEndDate ?? project?.end_date ?? new Date(),
    })
      .then((res) => console.log(res))
      .then(() => {
        setSelectedProducts([]);
        router.replace("/equipements/demande-envoyee");
      })
      .catch((err) => alert(err));
  };

  if (status == undefined)
    return (
      <>
        <div className="h-screen w-screen flex">
          <Spinner className="mx-auto my-auto size-8" />
        </div>
      </>
    );

  if (status !== "student") return notFound();

  return (
    <>
      <SiteHeader />
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="dashboard-x-padding flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <SectionCards>
              {!loadingProducts && currentProjectID == null && (
                <TextError text="Aucun projet n'a été sélectionné. Veuillez choisir un projet dans la barre de menu." />
              )}
              {currentProjectID && (
                <Card className="@container/card">
                  <CardHeader>
                    <CardTitle>Projet</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {loadingProject ? (
                      <Spinner className="mx-auto" />
                    ) : (
                      <p className="text-muted-foreground">
                        {project?.title} pour le cours de {project?.course_name}
                      </p>
                    )}
                  </CardContent>
                </Card>
              )}
              {currentProjectID && (
                <Card className="@container/card">
                  <CardHeader>
                    <CardTitle>Dates</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {loadingProject ? (
                      <Spinner className="mx-auto" />
                    ) : (
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-2">
                          <label
                            htmlFor="wishedStartDate"
                            className="text-sm font-medium min-w-fit"
                          >
                            Date de début :
                          </label>
                          <input
                            id="wishedStartDate"
                            type="date"
                            value={
                              wishedStartDate
                                ? moment(wishedStartDate).format("YYYY-MM-DD")
                                : ""
                            }
                            onChange={(e) =>
                              setWishedStartDate(
                                e.target.value ? new Date(e.target.value) : null
                              )
                            }
                            className="px-1.5 py-0.5 border rounded-md"
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <label
                            htmlFor="wishedEndDate"
                            className="text-sm font-medium min-w-fit"
                          >
                            Date de fin :
                          </label>
                          <input
                            id="wishedEndDate"
                            type="date"
                            value={
                              wishedEndDate
                                ? moment(wishedEndDate).format("YYYY-MM-DD")
                                : ""
                            }
                            onChange={(e) =>
                              setWishedEndDate(
                                e.target.value ? new Date(e.target.value) : null
                              )
                            }
                            className="px-1.5 py-0.5 border rounded-md"
                          />
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </SectionCards>

            <div>
              <CardTitle className="mb-2">
                {selectedProducts.length ?? 0} produit
                {(selectedProducts.length ?? 0) !== 1 && "s"} sélectionné
                {(selectedProducts.length ?? 0) !== 1 && "s"}
              </CardTitle>
              {loadingProducts ? (
                <Spinner className="my-10 mx-auto" />
              ) : (
                products && <DataTable data={products} />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons in foreground */}
      <>
        <div className="flex items-center justify-center w-full">
          <div className="flex gap-5 bottom-15 fixed items-center">
            <Button
              onClick={handleShowCancelAlert}
              variant="outline"
              className="text-md"
            >
              <IconX className="size-5" />
              Annuler
            </Button>
            <Button
              disabled={selectedProducts.length <= 0 || !currentProjectID}
              className="text-md"
              onClick={handleSendRequest}
            >
              <IconSend className="size-5" />
              Envoyer
            </Button>
          </div>
        </div>
      </>

      <AlertDialog open={showCancelAlert} onOpenChange={setShowCancelAlert}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Êtes-vous sûr ?</AlertDialogTitle>
            <AlertDialogDescription>
              Voulez-vous vraiment supprimer la demande ? Toutes les
              modifications seront perdues.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogDestructive onClick={handleCancel}>
              Supprimer
            </AlertDialogDestructive>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
