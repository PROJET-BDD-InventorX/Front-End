"use client";

import { SectionCards } from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { useContext } from "react";
import { UserPublicDataContext } from "../providers";
import TextInfo from "@/components/info/TextInfo";
import { DataTable } from "./loans-table";
import {
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Loan } from "@/lib/types";
import { downloadCsv, handleAddToClipboard } from "@/lib/utils";

type Data = {
  loans: Loan[];
};

export default function Page({ data }: { data: Data }) {
  const { loans } = data;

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
                    <CardTitle>Page d'Emprunts</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Vous verrez ici vos différents emprunts ou tous les
                      emprunts effectués pas des étudiants en fonction de votre
                      rôle.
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

  const textInfoText =
    status == "student"
      ? "En tant qu'étudiant, vous pouvez voir ici la liste de vos emprunts en cours et passés. Vous pouvez également gérer vos demandes d'emprunt et consulter les détails de chaque emprunt."
      : "En tant que responsable, vous pouvez voir ici tous les emprunts effectués par les étudiants. Pour approuver ou refuser les demandes, veuillez vous diriger vers la page Demandes du menu.";

  return (
    <>
      <SiteHeader
        dropdownMenuContent={
          status == "manager" && (
            <>
              <DropdownMenuLabel className="leading-4.5!">
                Actions sur les Emprunts
              </DropdownMenuLabel>
              <DropdownMenuGroup>
                <DropdownMenuItem onSelect={() => downloadCsv(loans, "loans")}>
                  Exporter au format .csv
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </>
          )
        }
      />
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="dashboard-x-padding flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <TextInfo
              title="Informations de la page d'Emprunts"
              text={textInfoText}
            />

            <DataTable data={loans} />
          </div>
        </div>
      </div>
    </>
  );
}
