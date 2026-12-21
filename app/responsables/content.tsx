"use client";

import { SectionCards } from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { useContext, useState } from "react";
import { UserPublicDataContext } from "../providers";
import { notFound } from "next/navigation";
import TextInfo from "@/components/info/TextInfo";
import { User } from "@/lib/types";
import { DataTable } from "./users-table";
import { Button } from "@/components/ui/button";
import { UserPlusIcon } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { promoteUser } from "@/lib/django/users";

type Data = {
  managers: User[];
};

export default function Page({ data }: { data: Data }) {
  const { managers } = data;

  const userPublicDataContext = useContext(UserPublicDataContext);
  const [showDialog, setShowDialog] = useState<boolean>(false);
  const [userIdInput, setUserIdInput] = useState<string>("");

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

  const handleAddUserToManagers = () => {
    setShowDialog(true);
    setUserIdInput("");
  };

  const handlePromoteUser = async () => {
    if (userIdInput.trim()) {
      await promoteUser(parseInt(userIdInput)).catch((err) => {
        alert(err);
      });
      setShowDialog(false);
    }
  };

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

            <div className="">
              <div className="flex justify-between items-center">
                <h3 className="font-medium text-lg mb-2">
                  {managers.length} utilisateur
                  {managers.length == 1 ? "" : "s"}
                </h3>

                <Button
                  onClick={handleAddUserToManagers}
                  size={"sm"}
                  variant={"ghost"}
                >
                  <UserPlusIcon className="size-5" />
                </Button>
              </div>
              <DataTable data={managers} />
            </div>
          </div>
        </div>
      </div>

      {/* Add Manager Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Promouvoir un utilisateur</DialogTitle>
            <DialogDescription>
              Entrez l&apos;ID de l&apos;utilisateur que vous souhaitez promouvoir en tant
              que responsable.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <Input
              placeholder="ID de l'utilisateur"
              value={userIdInput}
              onChange={(e) => setUserIdInput(e.target.value)}
            />
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Annuler</Button>
            </DialogClose>
            <Button onClick={handlePromoteUser} variant="default">
              Promouvoir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
