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
import { Loan } from "@/lib/types";
import moment from "moment";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type Data = {
  loan: Loan;
};

export default function Page({ data }: { data: Data }) {
  const { loan } = data;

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
                    <CardTitle>Page de Détails d'un Emprunt</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Vous verrez ici les détails d'un emprunt.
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

  const textInfoText =
    userStatus == "student"
      ? "En tant qu'étudiant, vous pouvez voir ici la liste de vos emprunts en cours et passés. Vous pouvez également gérer vos demandes d'emprunt et consulter les détails de chaque emprunt."
      : "En tant que responsable, vous pouvez voir ici tous les emprunts effectués par les étudiants. Pour approuver ou refuser les demandes, veuillez vous diriger vers la page Demandes du menu.";

  const {
    project_title,
    course_name,
    start_date,
    end_date,
    creation_date,
    items_quantity,
    status,
    student_id,
  } = loan;

  return (
    <>
      <SiteHeader rightCorner={<Badge variant={"default"}>{status}</Badge>} />
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="dashboard-x-padding flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <SectionCards>
              <Card className="@container/card">
                <CardHeader>
                  <CardTitle>Informations</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul>
                    <li>
                      <span className="font-medium">Statut :</span>{" "}
                      <span className="text-muted-foreground">{status}</span>
                    </li>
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
                      <span className="font-medium">Chef de projet :</span>{" "}
                      <span className="text-muted-foreground">
                        {items_quantity}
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
                        {start_date ? moment(start_date).format("L LT") : "-"}
                      </span>
                    </li>
                    <li>
                      <span className="font-medium">Date de fin :</span>{" "}
                      <span className="text-muted-foreground">
                        {end_date ? moment(end_date).format("L LT") : "-"}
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
              <DataTable data={loan.items} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
