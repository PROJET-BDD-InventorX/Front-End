"use client";

import { SectionCards } from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { useContext, useEffect, useState } from "react";
import { UserPublicDataContext } from "../providers";
import { notFound } from "next/navigation";
import TextInfo from "@/components/info/TextInfo";
import { User, UserPublicData } from "@/lib/types";
import { DataTable } from "./users-table";
import { Button } from "@/components/ui/button";
import { UserPlusIcon } from "lucide-react";

export default function Page() {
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
                    <CardTitle>Page de Gestion des Responsables</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Vous pouvez voir ici les différents responsables et en
                      désigner de nouveaux.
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

  const { status } = userPublicData || {};

  const [data, setData] = useState<User[] | null>(null);

  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetch(`/api/users/managers`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    })
      .then((res) => res.json())
      .then((data: User[] | null) => {
        if (data) {
          setData(data);
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching managers data:", error);
        setData(null);
      });
  }, []);

  const handleAddUserToManagers = () => {};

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
              title="Informations de la page de Responsables"
              text="Vous pouvez visualiser ici les différents responsables et en ajouter des nouveaux."
            />

            {loading ? (
              <Spinner className="self-center" />
            ) : (
              <div className="">
                <div className="flex justify-between items-center">
                  {data ? (
                    <p className="font-medium text-lg mb-2">
                      {data.length} utilisateur
                      {data.length == 1 ? "" : "s"}
                    </p>
                  ) : (
                    <></>
                  )}

                  <Button
                    onSelect={handleAddUserToManagers}
                    size={"sm"}
                    variant={"ghost"}
                  >
                    <UserPlusIcon className="size-5" />
                  </Button>
                </div>
                <DataTable data={data} />
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
