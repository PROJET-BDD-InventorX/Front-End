"use client";

import { SectionCards } from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { userData } from "@/lib/data";
import { UserPublicData } from "@/lib/types";
import { useContext, useEffect, useState } from "react";
import { UserPublicDataContext } from "../providers";
import { Spinner } from "@/components/ui/spinner";
import { IconPhoto, IconUser } from "@tabler/icons-react";

export default function Page() {
  // const [data, setData] = useState<UserPublicData>()

  // useEffect(() => {
  //     const userDataRes = userData

  //     setData(userDataRes)
  // })

  const context = useContext(UserPublicDataContext);

  if (!context)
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
                    <CardTitle>Page d'Informations du Compte</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Vous verrez ici les informations de votre compte.
                    </p>
                  </CardContent>
                </Card>
              </SectionCards>
            </div>
          </div>
        </div>
      </>
    );

  const { userPublicData } = context;

  const { firstname, lastname, id, status, projects } = userPublicData ?? {};

  return (
    <>
      <SiteHeader />
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="dashboard-x-padding flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <SectionCards>
              <Card className="@container/card">
                <CardContent className="flex items-center gap-5">
                  <div className="bg-accent rounded w-[5vw] h-[5vw] flex items-center justify-center">
                    <IconUser size={50} color="var(--sidebar-ring)" />
                  </div>
                  <div>
                    <CardTitle>
                      {firstname} {lastname}
                    </CardTitle>
                    <p className="text-muted-foreground capitalize mt-1">
                      {status}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </SectionCards>
            <SectionCards>
              <Card className="@container/card">
                <CardHeader>
                  <CardTitle>Informations</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul>
                    <li>
                      <b>Matricule : </b>
                      {id}
                    </li>
                    <li>
                      <b>Adresse mail : </b>
                      {id}@umons.ac.be
                    </li>
                    {projects && (
                      <li>
                        <b>Projets : </b>
                        Vous êtes inscrit à {projects} projets
                      </li>
                    )}
                  </ul>
                </CardContent>
              </Card>
            </SectionCards>
          </div>
        </div>
      </div>
    </>
  );
}
