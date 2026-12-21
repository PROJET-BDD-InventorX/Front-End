"use client";

import { SectionCards } from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { useContext, useState } from "react";
import { UserPublicDataContext } from "../providers";
import TextInfo from "@/components/info/TextInfo";
import { DataTable } from "./loans-table";
import {
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Loan, LoanStatus } from "@/lib/types";
import { downloadCsv, handleAddToClipboard } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Data = {
  loans: Loan[];
};

export default function Page({ data }: { data: Data }) {
  const { loans } = data;

  const userPublicDataContext = useContext(UserPublicDataContext);
  const [loanStatusFilter, setLoanStatusFilter] = useState<
    LoanStatus | "all" | "delayed"
  >("all");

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
                    <CardTitle>Page d&apos;Emprunts</CardTitle>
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

  const textFootFooter1 =
    status == "student"
      ? "Appuyez sur les 3 petits points à droite de chaque emprunt afin d'accéder aux diverses actions disponibles."
      : "Pour modifier le statut d'un emprunt, veuillez cliquer sur les 3 petits points à droite de chaque emprunt et sélectionner l'action appropriée. Cependant, le statut des validation ne peut être modifié que depuis la page 'Demandes', pour traiter les demandes vous devez donc vous dirigez vers cette page.";

  const textFootFooter2 =
    status == "student"
      ? "Si vous avez des questions concernant vos emprunts, n'hésitez pas à contacter le service d'assistance."
      : "N'oubliez pas de vérifier régulièrement les demandes d'emprunt en attente pour assurer un traitement rapide.";

  const filteredLoans = () => {
    if (loanStatusFilter === "all") return loans;
    if (loanStatusFilter === "delayed") {
      return loans.filter((loan) => {
        const endDate = new Date(loan.end_date);
        const currentDate = new Date();
        return loan.loan_status === "active" && endDate < currentDate;
      });
    }

    return loans.filter((loan) => loan.loan_status === loanStatusFilter);
  };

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
              footer1={textFootFooter1}
              footer2={textFootFooter2}
            />

            <div className="flex gap-4 items-end justify-between -mb-2">
              <h3 className="font-medium text-lg">
                {filteredLoans().length}{" "}
                {filteredLoans().length !== loans.length &&
                  `sur ${loans.length}`}{" "}
                emprunt
                {loans.length == 1 ? "" : "s"}
              </h3>

              <Select
                value={loanStatusFilter}
                onValueChange={(value) =>
                  setLoanStatusFilter(value as LoanStatus | "all" | "delayed")
                }
              >
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tout</SelectItem>
                  <SelectItem value="delayed">En retard</SelectItem>
                  <SelectItem value="to_collect">À collecter</SelectItem>
                  <SelectItem value="active">En cours</SelectItem>
                  <SelectItem value="done">Terminés</SelectItem>
                  <SelectItem value="denied">Refusés</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <DataTable data={filteredLoans()} />
          </div>
        </div>
      </div>
    </>
  );
}
