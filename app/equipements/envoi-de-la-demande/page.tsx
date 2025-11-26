"use client";

import { SiteHeader } from "@/components/site-header";
import { Spinner } from "@/components/ui/spinner";
import { useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CurrentProjectIDContext,
  SelectedProductsContext,
} from "../../providers";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionCards } from "@/components/section-cards";
import { projects } from "@/lib/data";
import { Project } from "@/lib/types";
import { DataTable } from "./products-table";
import { Button } from "@/components/ui/button";
import { IconSend, IconX } from "@tabler/icons-react";

export default function Page() {
  const [projectData, setProjectData] = useState<Project | null>(null);

  const currentProjectIDContext = useContext(CurrentProjectIDContext);
  const selectedProductsContext = useContext(SelectedProductsContext);

  const router = useRouter();

  if (!selectedProductsContext || !currentProjectIDContext) {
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

  const { currentProjectID, setCurrentProjectID } = currentProjectIDContext;
  const { selectedProducts, setSelectedProducts } = selectedProductsContext;

  useEffect(() => {
    const projectRes = projects.find(
      (project) => project.id == currentProjectID
    );

    if (projectRes) {
      setProjectData(projectRes);
    }
  }, []);

  const handleCancel = () => {
    setSelectedProducts([]);
    // router.back();

    router.replace("/equipements"); // route de fallback si pas d'historique
  };

  return (
    <>
      <SiteHeader />
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="dashboard-x-padding flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <SectionCards>
              <Card className="@container/card">
                <CardHeader>
                  <CardTitle>Projet</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {projectData?.name} pour le cours de XXXXXXX
                  </p>
                </CardContent>
              </Card>
              <Card className="@container/card">
                <CardHeader>
                  <CardTitle>Échéance</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    À rendre pour le xx/xx/xx au plus tard
                  </p>
                </CardContent>
              </Card>
            </SectionCards>

            <div>
              <CardTitle className="mb-2">
                {selectedProducts.length ?? 0} produits sélectionnés
              </CardTitle>
              <DataTable />
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons in foreground */}
      {currentProjectID && (
        <>
          <div className="flex items-center justify-center w-full">
            <div className="flex gap-5 bottom-15 fixed items-center">
              <Button
                onClick={handleCancel}
                variant="outline"
                className="text-md"
              >
                <IconX className="size-5" />
                Annuler
              </Button>
              <Button className="text-md">
                <IconSend className="size-5" />
                Envoyer
              </Button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
