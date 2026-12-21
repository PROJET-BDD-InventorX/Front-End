import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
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
import { Project } from "@/lib/types";
import { IconPhoto } from "@tabler/icons-react";
import moment from "moment";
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
import { handleAddToClipboard } from "@/lib/utils";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { getStudent } from "@/lib/django/users";

export function DataTable({ data }: { data: Project[] }) {
  const [showAlertDialog, setShowAlertDialog] = useState<boolean>(false);

  const router = useRouter();

  const handleSendMail = (
    studentID: number,
    projectID: number,
    projectTitle: string,
    courseName: string
  ) => {
    getStudent(studentID)
      .then((res) => {
        const studentEmail = res?.email;
        router.push(
          "mailto:" +
            studentEmail +
            "?subject=Concernant votre projet : " +
            projectTitle +
            "&body=Bonjour,%0D%0A%0D%0AVotre projet '" +
            projectTitle +
            "' pour le cours de '" +
            courseName +
            "' (ID: " +
            projectID +
            ") nécessite votre attention.%0D%0A%0D%0ACordialement,%0D%0AL'équipe InventorX"
        );
      })
      .catch((error) => {
        alert(error);
      });
  };
  const handleSeeStudentsList = (project_id: number) => {
    router.push(`/projets/${project_id}`);
  };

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
            <TableHead>Projet</TableHead>
            <TableHead>Cours</TableHead>
            <TableHead>Date de Début</TableHead>
            <TableHead>Date de Fin</TableHead>
            <TableHead>Chef du Groupe</TableHead>
            <TableHead>Étudiants</TableHead>
            <TableHead className="text-right"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((project, index) => {
            const {
              title,
              description,
              id,
              start_date,
              end_date,
              course_name,
              team_leader_id,
              student_ids,
            } = project;

            return (
              <TableRow key={index}>
                <TableCell className="@sm/main:max-w-[200px] @xl/main:max-w-[250px]">
                  <p className="font-semibold text-[1rem] truncate">{title}</p>
                  <p className="text-muted-foreground truncate">
                    {description ?? (
                      <span className="italic">
                        Aucune description fournies
                      </span>
                    )}
                  </p>
                </TableCell>
                <TableCell className="@sm/main:max-w-[200px] @xl/main:max-w-[250px] font-semibold">
                  {course_name}
                </TableCell>
                <TableCell className="@sm/main:max-w-[200px] @xl/main:max-w-[250px]">
                  {moment(start_date).format("L")}
                </TableCell>
                <TableCell className="@sm/main:max-w-[200px] @xl/main:max-w-[250px]">
                  {moment(end_date).format("L")}
                </TableCell>
                <TableCell className="@sm/main:max-w-[200px] @xl/main:max-w-[250px]">
                  {team_leader_id}
                </TableCell>
                <TableCell className="@sm/main:max-w-[200px] @xl/main:max-w-[250px]">
                  {student_ids.length}
                </TableCell>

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
                        Actions sur le Projet
                      </DropdownMenuLabel>
                      <DropdownMenuGroup>
                        <DropdownMenuItem
                          onSelect={() =>
                            handleSendMail(
                              team_leader_id!,
                              id,
                              title,
                              course_name
                            )
                          }
                        >
                          Envoyer un mail au chef du groupe
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => handleCopyID(id)}>
                          Copier l&apos;identifiant
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onSelect={() => handleSeeStudentsList(id)}
                      >
                        Voir la liste des étudiants
                      </DropdownMenuItem>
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
