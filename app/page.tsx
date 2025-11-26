import { SectionCards } from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import moment from "moment";

export default function Page() {
  return (
    <>
      <SiteHeader />
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="dashboard-x-padding flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            {/* <div className="default-card-padding">
              <h1 className="text-2xl font-semibold">
                Bienvenue sur la plateforme de location de matériel
                universitaire
              </h1>
              <p className="text-muted-foreground">
                Cette plateforme permet aux étudiants de l’université de faire
                des demandes de location de matériel pour leurs différents
                projets. Vous pouvez parcourir le menu{" "}
                <strong>Équipements</strong> pour consulter et sélectionner les
                produits disponibles, et accéder au menu{" "}
                <strong>Emprunts</strong> pour suivre les prêts que vous avez
                déjà effectués.
              </p>
            </div> */}
            <SectionCards>
              <Card className="@container/card">
                <CardHeader>
                  <CardTitle>
                    Bienvenue sur la plateforme de location de matériel
                    universitaire
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Cette plateforme permet aux étudiants de l’université de
                    faire des demandes de location de matériel pour leurs
                    différents projets. Vous pouvez parcourir le menu{" "}
                    <strong>Équipements</strong> pour consulter et sélectionner
                    les produits disponibles, et accéder au menu{" "}
                    <strong>Emprunts</strong> pour suivre les prêts que vous
                    avez déjà effectués.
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
