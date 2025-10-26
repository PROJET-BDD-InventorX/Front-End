"use client";

import { SectionCards } from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Page() {
  return (
    <>
      <SiteHeader />
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="dashboard-x-padding flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            {/* <SectionCards />
            <div className="dashboard-x-padding">
              <ChartAreaInteractive />
            </div> */}
            <SectionCards>
              <Card className="@container/card">
                <CardHeader>
                  <CardTitle>Page d'emprunts</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground max-w-2xl">
                    Vous verrez ici vos différents emprunts ou tous les emprunts
                    effectués pas des étudiants en fonction de votre rôle.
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
