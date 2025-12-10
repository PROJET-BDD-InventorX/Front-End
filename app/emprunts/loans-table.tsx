import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Loan, Project } from "@/lib/types";
import { useContext, useState } from "react";
import { UserPublicDataContext } from "@/app/providers";
import { Badge } from "@/components/ui/badge";

import moment from "moment";
import { MoreVerticalIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  downloadCsv,
  handleAddToClipboard,
  loanLabelFormatter,
} from "@/lib/utils";
import { useRouter } from "next/navigation";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { getStudent } from "@/lib/django/users";
import { getProject } from "@/lib/django/projects";
import StatusBadge from "@/components/statusBadge";

export function DataTable({ data }: { data: Loan[] }) {
  const userPublicDataContext = useContext(UserPublicDataContext);

  if (!userPublicDataContext) return null;

  const { userPublicData } = userPublicDataContext;

  const { status } = userPublicData ?? {};

  const [showAlertDialog, setShowAlertDialog] = useState<boolean>(false);

  const router = useRouter();

  const handleNavigateToLoanDetails = (
    id: number,
    newWindow: boolean = false
  ) => {
    if (newWindow) {
      window.open(`/emprunts/${id}`, "_blank");
    } else {
      router.push(`/emprunts/${id}`);
    }
  };

  const handleCopyID = (id: number) => {
    handleAddToClipboard(id.toString()).then(() => {
      setShowAlertDialog(true);
    });
  };

  const handleSendMail = (studentID: number, loanID: number) => {
    getStudent(studentID)
      .then((res) => {
        const studentEmail = res?.email;
        router.push(
          "mailto:" +
            studentEmail +
            "?subject=Concernant votre emprunt&body=Bonjour,%0D%0A%0D%0AVotre emprunt (ID: " +
            loanID +
            ") nécessite votre attention.%0D%0A%0D%0ACordialement,%0D%0AL'équipe InventorX"
        );
      })
      .catch((error) => {
        alert(error);
      });
  };

  const getTeamLeaderID = async (projectID: number) => {
    const project: Project = await getProject(projectID);
    return project.team_leader_id;
  };

  return (
    <div className="overflow-hidden rounded-md border px-5">
      <Table>
        <TableHeader>
          <TableRow className="*:font-bold">
            <TableHead>Projet</TableHead>
            <TableHead>Cours</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead>Date de Création</TableHead>
            <TableHead>Date de Début</TableHead>
            <TableHead>Date de Fin</TableHead>
            <TableHead>Éléments</TableHead>
            <TableHead className="text-right"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((loan, index) => {
            const {
              project_title,
              course_name,
              request_status,
              loan_status,
              start_date,
              end_date,
              creation_date,
              id,
              items_quantity,
              student_id,
              project_id,
            } = loan;

            return (
              <TableRow key={index}>
                <TableCell className="font-medium">{project_title}</TableCell>
                <TableCell className="font-medium">{course_name}</TableCell>
                <TableCell>
                  <StatusBadge status={request_status} />
                </TableCell>
                {/* Date de création */}
                <TableCell>
                  {creation_date ? moment(creation_date).format("L") : "-"}
                </TableCell>
                {/* Date de début */}
                <TableCell>
                  {start_date ? moment(start_date).format("L") : "-"}
                </TableCell>
                {/* Date de fin */}
                <TableCell>
                  {end_date ? moment(end_date).format("L") : "-"}
                </TableCell>
                <TableCell className="font-medium">{items_quantity}</TableCell>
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
                        Actions sur l'Emprunt
                      </DropdownMenuLabel>
                      <DropdownMenuGroup>
                        <DropdownMenuItem
                          onSelect={() =>
                            handleNavigateToLoanDetails(id, false)
                          }
                        >
                          Ouvrir
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onSelect={() => handleNavigateToLoanDetails(id, true)}
                        >
                          Ouvrir dans une nouvelle fenêtre
                        </DropdownMenuItem>
                      </DropdownMenuGroup>

                      {status == "manager" && (
                        <>
                          <DropdownMenuSeparator />

                          <DropdownMenuGroup>
                            <DropdownMenuItem
                              onSelect={() => handleSendMail(student_id, id)}
                            >
                              Envoyer un mail au demandeur
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onSelect={async () =>
                                handleSendMail(
                                  await getTeamLeaderID(project_id),
                                  id
                                )
                              }
                            >
                              Envoyer un mail au chef de projet
                            </DropdownMenuItem>
                          </DropdownMenuGroup>
                          <DropdownMenuSeparator />

                          <DropdownMenuGroup>
                            <DropdownMenuItem onSelect={() => handleCopyID(id)}>
                              Copier l'identifiant de l'emprunt
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onSelect={() => handleCopyID(student_id)}
                            >
                              Copier l'identifiant du demandeur
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onSelect={async () =>
                                handleCopyID(await getTeamLeaderID(project_id))
                              }
                            >
                              Copier l'identifiant du chef de projet
                            </DropdownMenuItem>
                          </DropdownMenuGroup>

                          <DropdownMenuSeparator />
                        </>
                      )}
                      <DropdownMenuGroup>
                        <DropdownMenuItem
                          onSelect={() => downloadCsv([loan], "loan_" + id)}
                        >
                          Exporter au format .csv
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
              Vous pouvez dès maintenant coller l'identifiant où vous le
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
