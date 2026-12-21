import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogDestructive,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { User } from "@/lib/types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreVerticalIcon } from "lucide-react";
import { useState } from "react";
import { handleAddToClipboard } from "@/lib/utils";
import { useRouter } from "next/navigation";

export function DataTable({ data }: { data: User[] | null }) {
  const [showAlertDialog1, setShowAlertDialog1] = useState<boolean>(false);
  const [showAlertDialog2, setShowAlertDialog2] = useState<boolean>(false);

  const [alertDialogUser, setAlertDialogUser] = useState<User | null>(null);

  const router = useRouter();

  const handleCopyID = (id: number) => {
    handleAddToClipboard(id.toString()).then(() => {
      setShowAlertDialog1(true);
    });
  };

  const handleRemoveManager = (user: User) => {
    setAlertDialogUser(user);
    setShowAlertDialog2(true);
  };

  const handleConfirmRemoveManager = () => {
    alert("Cette fonctionnalité n'est pas encore implémentée.");
  };

  const handleSendMail = (email: string) => {
    router.push("mailto:" + email + "?body=Bonjour,%0D%0A%0D%0A");
  };

  return (
    <div className="overflow-hidden rounded-md border px-5">
      <Table>
        <TableHeader>
          <TableRow className="*:font-bold">
            <TableHead>Prénom</TableHead>
            <TableHead>Nom</TableHead>

            <TableHead>Mail</TableHead>

            <TableHead>Demandes Validées</TableHead>
            <TableHead>Demandes Refusées</TableHead>

            <TableHead className="text-right"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data?.map((user, index) => {
            const {
              first_name,
              last_name,
              email,
              accepted_requests,
              denied_requests,
              id,
            } = user;
            return (
              <TableRow key={index}>
                <TableCell className="font-medium">{first_name}</TableCell>
                <TableCell className="font-medium">{last_name}</TableCell>

                <TableCell>{email}</TableCell>

                <TableCell className="">{accepted_requests}</TableCell>
                <TableCell className="">{denied_requests}</TableCell>

                <TableCell className="text-right">
                  <DropdownMenu modal={false}>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        aria-label="Open menu"
                        size="icon-sm"
                      >
                        <MoreVerticalIcon />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      className="w-40 **:leading-4"
                      align="end"
                    >
                      <DropdownMenuLabel className="leading-4.5!">
                        Actions sur l&apos;Utilisateur
                      </DropdownMenuLabel>
                      <DropdownMenuGroup>
                        <DropdownMenuItem
                          onSelect={() => handleSendMail(email)}
                        >
                          Envoyer un Mail à {first_name} {last_name}
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => handleCopyID(id)}>
                          Copier l&apos;Identifiant
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                      <DropdownMenuSeparator />

                      <DropdownMenuGroup>
                        <DropdownMenuItem
                          onSelect={() => handleRemoveManager(user)}
                        >
                          Supprimer le Responsable
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      {/* ID alert dialog */}
      <AlertDialog open={showAlertDialog1} onOpenChange={setShowAlertDialog1}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Identifiant Copié !</AlertDialogTitle>
            <AlertDialogDescription>
              Vous pouvez dès maintenant coller l&apos;identifiant où vous le
              souhaitez.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction>Continuer</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Remove manager alert dialog */}
      <AlertDialog open={showAlertDialog2} onOpenChange={setShowAlertDialog2}>
        {alertDialogUser && (
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Êtes-vous sûr ?</AlertDialogTitle>
              <AlertDialogDescription>
                Voulez-vous vraiment supprimer{" "}
                <b>
                  {alertDialogUser.first_name} {alertDialogUser.last_name}
                </b>{" "}
                de la liste des responsables ?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Annuler</AlertDialogCancel>
              <AlertDialogDestructive onClick={handleConfirmRemoveManager}>
                Supprimer
              </AlertDialogDestructive>
            </AlertDialogFooter>
          </AlertDialogContent>
        )}
      </AlertDialog>
    </div>
  );
}
