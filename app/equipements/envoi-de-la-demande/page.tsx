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

export default function Page() {
  const userPublicDataContext = useContext(UserPublicDataContext);
  const currentProjectIDContext = useContext(CurrentProjectIDContext);
  const selectedProductsContext = useContext(SelectedProductsContext);

  const router = useRouter();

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
                    <CardTitle>Page d'Envoi de la Demande</CardTitle>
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
  const { currentProjectID } = currentProjectIDContext;
  const { selectedProducts, setSelectedProducts } = selectedProductsContext;

  const { status } = userPublicData ?? {};

  const [project, setProject] = useState<Project | null>(null);
  const [products, setProducts] = useState<Product[] | null>(null);

  const [showCancelAlert, setShowCancelAlert] = useState(false);

  const [loadingProject, setLoadingProject] = useState<boolean>(true);
  const [loadingProducts, setLoadingProducts] = useState<boolean>(true);

  useEffect(() => {
    getProjectData();

    fetch(`/api/items?ids=${selectedProducts.map((p) => p.id).join(",")}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoadingProducts(false);
      });
  }, []);

  useEffect(() => {
    setLoadingProject(true);
    getProjectData();
  }, [currentProjectID]);

  const getProjectData = () => {
    fetch("/api/projects/" + currentProjectID)
      .then((res) => res.json())
      .then((data) => {
        setProject(data);
        setLoadingProject(false);
      });
  };

  const handleShowCancelAlert = () => {
    setShowCancelAlert(true);
  };

  const handleCancel = () => {
    setSelectedProducts([]);

    router.replace("/equipements"); // route de fallback si pas d'historique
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
                    <CardTitle>Échéance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {loadingProject ? (
                      <Spinner className="mx-auto" />
                    ) : (
                      <p className="text-muted-foreground">
                        À rendre pour le {moment(project?.end_date).format("L")}{" "}
                        au plus tard
                      </p>
                    )}
                  </CardContent>
                </Card>
              )}
            </SectionCards>

            <div>
              <CardTitle className="mb-2">
                {selectedProducts.length ?? 0} produits sélectionnés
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
