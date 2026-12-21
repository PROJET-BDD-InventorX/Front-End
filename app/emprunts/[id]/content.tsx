"use client";

import { SectionCards } from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { useContext } from "react";
import { UserPublicDataContext } from "../../providers";
import TextInfo from "@/components/info/TextInfo";
import { DataTable } from "./products-table";
import {
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Loan, Product, Project } from "@/lib/types";
import moment from "moment";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import BackButton from "@/components/backButton";
import { loanLabelFormatter } from "@/lib/utils";
import StatusBadge from "@/components/statusBadge";

type Data = {
  loan: Loan;
  project: Project;
  productsWithCopies: Product[];
};

export default function Page({ data }: { data: Data }) {
  const { loan, project, productsWithCopies } = data;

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
                    <CardTitle>Page de Détails d&apos;un Emprunt</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Vous verrez ici les détails d&apos;un emprunt.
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

  const { status: userStatus } = userPublicData ?? {};

  const {
    project_title,
    course_name,
    start_date,
    end_date,
    creation_date,
    items_quantity,
    request_status,
    loan_status,
    student_id,
    id,
    comment,
    manager_id,
    manager_email,
  } = loan;

  const { team_leader_id, description } = project;

  return (
    <>
      <SiteHeader
        rightCorner={
          <div className="flex gap-2">
            <StatusBadge status={request_status} />
            {request_status !== "pending" && (
              <StatusBadge status={loan_status} />
            )}
          </div>
        }
      />
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="dashboard-x-padding flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <BackButton />
            <SectionCards>
              <Card className="@container/card">
                <CardHeader>
                  <CardTitle>Étudiants</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul>
                    {/* <li>
                      <span className="font-medium">Statut :</span>{" "}
                      <span className="text-muted-foreground">
                        {loanLabelFormatter(request_status)}
                      </span>
                    </li> */}
                    {/* <li>
                      <span className="font-medium">Nombre d'articles :</span>{" "}
                      {items_quantity}
                    </li> */}
                    <li>
                      <span className="font-medium">
                        Étudiant à la base de la demande :
                      </span>{" "}
                      <span className="text-muted-foreground">
                        {student_id}
                      </span>
                    </li>
                    <li>
                      <span className="font-medium">
                        Étudiant chef de projet :
                      </span>{" "}
                      <span className="text-muted-foreground">
                        {team_leader_id}
                      </span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              <Card className="@container/card">
                <CardHeader>
                  <CardTitle>Projet</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {project_title} pour le cours de {course_name}
                  </p>
                  <p className="text-muted-foreground">{description}</p>
                </CardContent>
              </Card>
              <Card className="@container/card">
                <CardHeader>
                  <CardTitle>Dates</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul>
                    <li>
                      <span className="font-medium">Date de création :</span>{" "}
                      <span className="text-muted-foreground">
                        {creation_date
                          ? moment(creation_date).format("L LT")
                          : "-"}
                      </span>
                    </li>
                    <li>
                      <span className="font-medium">Date de début :</span>{" "}
                      <span className="text-muted-foreground">
                        {start_date ? moment(start_date).format("L") : "-"}
                      </span>
                    </li>
                    <li>
                      <span className="font-medium">Date de fin :</span>{" "}
                      <span className="text-muted-foreground">
                        {end_date ? moment(end_date).format("L") : "-"}
                      </span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              <Card className="@container/card">
                <CardHeader>
                  <CardTitle>Traitement de la demande</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul>
                    <li>
                      <span className="font-medium">
                        Statut de validation :
                      </span>{" "}
                      <span className="text-muted-foreground">
                        {loanLabelFormatter(request_status)}
                      </span>
                    </li>
                    <li>
                      <span className="font-medium">Statut de l&apos;emprunt :</span>{" "}
                      <span className="text-muted-foreground">
                        {loanLabelFormatter(loan_status)}
                      </span>
                    </li>
                    <li>
                      <span className="font-medium">
                        Responsable ayant traité la demande :
                      </span>{" "}
                      <span className="text-muted-foreground">
                        {manager_id} - {manager_email}
                      </span>
                    </li>
                    <li>
                      <span className="font-medium">Commentaire :</span>{" "}
                      <span className="text-muted-foreground">
                        {comment ?? "Aucun commentaire"}
                      </span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </SectionCards>

            <div>
              <p className="font-medium text-lg mb-2">
                {items_quantity ?? 0} élément
                {items_quantity == 1 ? "" : "s"}
              </p>
              <DataTable data={{ products: loan.items, productsWithCopies }} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
