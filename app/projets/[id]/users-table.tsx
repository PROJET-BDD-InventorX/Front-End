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

export function DataTable({ data }: { data: User[] }) {
  const [showAlertDialog, setShowAlertDialog] = useState<boolean>(false);

  const handleCopyID = (id: number) => {
    handleAddToClipboard(id.toString()).then(() => {
      setShowAlertDialog(true);
    });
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
                        <DropdownMenuItem onSelect={() => null}>
                          Envoyer un Mail à {first_name} {last_name}
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => handleCopyID(id)}>
                          Copier l&apos;Identifiant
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
      <AlertDialog open={showAlertDialog} onOpenChange={setShowAlertDialog}>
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
    </div>
  );
}
