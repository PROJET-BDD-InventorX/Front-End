"use client";

import { useContext } from "react";
import { SiteHeader } from "@/components/site-header";
import { Spinner } from "@/components/ui/spinner";
import { SectionCards } from "@/components/section-cards";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User } from "@/lib/types";
import { notFound } from "next/navigation";
import TextInfo from "@/components/info/TextInfo";
import { DataTable } from "./users-table";
import { UserPublicDataContext } from "@/app/providers";

type Data = {
  students: User[];
};

export default function Page({ data }: { data: Data }) {
  const { students } = data;

  const userPublicDataContext = useContext(UserPublicDataContext);

  if (!userPublicDataContext) {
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
                    <CardTitle>Page de liste d&apos;Étudiants</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Vous verrez ici la liste de tous les étudiants liés au
                      projet.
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

  const { status } = userPublicData ?? {};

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
              title="Informations de la page de Projets"
              text="Vous pouvez visualiser ici la liste de tous les projets des étudiants."
            />

            <div className="">
              <div className="flex justify-between items-center">
                {data ? (
                  <p className="font-medium text-lg mb-2">
                    {students.length} étudiant
                    {students.length == 1 ? "" : "s"}
                  </p>
                ) : (
                  <></>
                )}
              </div>
              <DataTable data={students} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
