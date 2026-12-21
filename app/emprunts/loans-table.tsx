import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Copy, Loan, LoanStatus, Product, Project } from "@/lib/types";
import { useContext, useEffect, useState } from "react";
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
import { makeLoanActive, makeLoanReturned } from "@/lib/django/loans";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getCopiesByLoan } from "@/lib/django/items";
import { Spinner } from "@/components/ui/spinner";

export function DataTable({ data }: { data: Loan[] }) {
  const userPublicDataContext = useContext(UserPublicDataContext);

  const [showAlertDialog, setShowAlertDialog] = useState<boolean>(false);
  const [showDialog, setShowDialog] = useState<boolean>(false);

  const [selectedLoanID, setSelectedLoanID] = useState<number | null>(null);
  const [selectedLoanItems, setSelectedLoanItems] = useState<Product[]>([]);
  const [selectedDamagedCopies, setSelectedDamagedCopies] = useState<number[]>(
    []
  );

  const [loading, setLoading] = useState<boolean>(false);

  const router = useRouter();

  useEffect(() => {
    if (showDialog === false) {
      setSelectedDamagedCopies([]);
      setSelectedLoanID(null);
      setTimeout(() => {
        setSelectedLoanItems([]);
      }, 200);
    }
  }, [showDialog]);

  if (!userPublicDataContext) return null;

  const { userPublicData } = userPublicDataContext;

  const { status } = userPublicData ?? {};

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

  const handleMakeLoanActive = async (loanID: number) => {
    makeLoanActive(loanID)
      .then(() => {
        window.location.reload();
      })
      .catch((error) => alert(error));
  };

  const handleMakeLoanReturned = async (loanID: number) => {
    if (loanID !== null) {
      setShowDialog(true);
      setLoading(true);
      setSelectedLoanID(loanID);

      await getCopiesByLoan(loanID)
        .then((items) => {
          setSelectedLoanItems(items);
          setLoading(false);
        })
        .catch((error) => {
          alert(error);
        });
    }
  };

  const handleSelectCopy = (copyId: number) => {
    setSelectedDamagedCopies((prev) =>
      prev.includes(copyId)
        ? prev.filter((id) => id !== copyId)
        : [...prev, copyId]
    );
  };

  const CopiesList = () => {
    return (
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 justify-between my-5">
        {selectedLoanItems.map((item, index) => {
          const { name } = item;
          return (
            <div key={index} className="flex flex-col gap-2">
              <b>
                {name} (ID : {item.id})
              </b>
              <ul className="flex flex-col gap-1">
                {item.copies_list?.map((copy) => {
                  const { id, serial_number } = copy;
                  return (
                    <li key={id} className="flex gap-2">
                      <Button
                        onClick={() => handleSelectCopy(id)}
                        variant={"ghost"}
                        size={"sm"}
                      >
                        {selectedDamagedCopies.includes(id) && (
                          <span className="text-blue-500">✓</span>
                        )}
                        <span>ID : </span> {id}, <span>Numéro de Série : </span>{" "}
                        {serial_number}
                      </Button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    );
  };

  const handleConfirmMakeLoanReturned = async () => {
    if (selectedLoanID === null) return;

    await makeLoanReturned({
      id: selectedLoanID,
      damaged_copies: selectedDamagedCopies,
    })
      .then(() => {
        window.location.reload();
      })
      .catch((error) => alert(error));
  };

  const isDelayed = (end_date: Date, loan_status: LoanStatus) => {
    const currentDate = new Date();
    const endDate = new Date(end_date);

    if (!end_date) return false;
    if (loan_status == "done") return false;

    return endDate < currentDate;
  };

  return (
    <div className="overflow-hidden rounded-md border px-5">
      <Table>
        <TableHeader>
          <TableRow className="*:font-bold">
            <TableHead>Projet</TableHead>
            <TableHead>Cours</TableHead>
            <TableHead>Statut de Validation</TableHead>
            <TableHead>Statut de l&apos;Emprunt</TableHead>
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
              <TableRow
                key={index}
                className={`${
                  isDelayed(end_date, loan_status) && "bg-red-100 animate-pulse"
                }`}
              >
                <TableCell className="font-medium">{project_title}</TableCell>
                <TableCell className="font-medium">{course_name}</TableCell>
                <TableCell>
                  <StatusBadge status={request_status} />
                </TableCell>
                <TableCell>
                  {request_status == "pending" ? (
                    "-"
                  ) : (
                    <StatusBadge status={loan_status} />
                  )}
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
                        Actions sur l&apos;Emprunt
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

                          {request_status == "processed" &&
                            (loan_status == "to_collect" ||
                              loan_status == "active") && (
                              <>
                                <DropdownMenuGroup>
                                  {loan_status == "to_collect" && (
                                    <DropdownMenuItem
                                      onSelect={() => handleMakeLoanActive(id)}
                                    >
                                      Marquer l&apos;emprut comme &quot;Emprunté&quot;
                                    </DropdownMenuItem>
                                  )}
                                  {loan_status == "active" && (
                                    <DropdownMenuItem
                                      onSelect={() =>
                                        handleMakeLoanReturned(id)
                                      }
                                    >
                                      Marquer l&apos;emprunt comme &quot;Retourné&quot;
                                    </DropdownMenuItem>
                                  )}
                                </DropdownMenuGroup>

                                <DropdownMenuSeparator />
                              </>
                            )}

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
                              Copier l&apos;identifiant de l&apos;emprunt
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onSelect={() => handleCopyID(student_id)}
                            >
                              Copier l&apos;identifiant du demandeur
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onSelect={async () =>
                                handleCopyID(await getTeamLeaderID(project_id))
                              }
                            >
                              Copier l&apos;identifiant du chef de projet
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
              Vous pouvez dès maintenant coller l&apos;identifiant où vous le
              souhaitez.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction>Continuer</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Return Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-[425px] md:max-w-[800px] flex flex-col max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>Des exemplaires sont-ils endommagés ?</DialogTitle>
            <DialogDescription>
              Sélectionnez les exemplaires endommagés parmi ceux retournés. Si
              aucun n&apos;est endommagé, laissez la liste vide. Cliquez sur
              &quot;Enregistrer&quot; pour confirmer le retour des exemplaires.
            </DialogDescription>
          </DialogHeader>
          <div className="flex-1 overflow-y-auto pr-4">
            {loading ? <Spinner className="mx-auto my-10" /> : CopiesList()}
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Annuler</Button>
            </DialogClose>
            <Button onClick={handleConfirmMakeLoanReturned} type="submit">
              Enregistrer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
