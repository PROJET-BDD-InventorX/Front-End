import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Loan } from "@/lib/types";
import { useContext } from "react";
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
import { downloadCsv, handleAddToClipboard } from "@/lib/utils";

export function DataTable({ data }: { data: Loan[] }) {
  const userPublicDataContext = useContext(UserPublicDataContext);

  if (!userPublicDataContext) return null;

  const { userPublicData } = userPublicDataContext;

  const { status } = userPublicData ?? {};

  const handleSeeAllProducts = (id: number) => {
    window.open(`/emprunts/${id}`, "_blank");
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
              status: loanStatus,
              start_date,
              end_date,
              creation_date,
              id,
              items_quantity,
            } = loan;

            return (
              <TableRow key={index}>
                <TableCell className="font-medium">{project_title}</TableCell>
                <TableCell className="font-medium">{course_name}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{loanStatus}</Badge>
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
                      {status == "manager" && (
                        <>
                          <DropdownMenuGroup>
                            <DropdownMenuItem
                              onSelect={async () =>
                                await handleAddToClipboard(id.toString())
                              }
                            >
                              Copier l'Identifiant de l'Emprunt
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onSelect={() => alert("not implemented")}
                            >
                              Copier l'Identifiant du Chef de Projet
                            </DropdownMenuItem>
                          </DropdownMenuGroup>
                          <DropdownMenuSeparator />

                          <DropdownMenuGroup>
                            <DropdownMenuItem
                              onSelect={() => alert("not implemented")}
                            >
                              Envoyer un Mail au Demandeur
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onSelect={() => alert("not implemented")}
                            >
                              Envoyer un Mail au Chef de Projet
                            </DropdownMenuItem>
                          </DropdownMenuGroup>
                          <DropdownMenuSeparator />
                        </>
                      )}
                      <DropdownMenuGroup>
                        <DropdownMenuItem
                          onSelect={() => handleSeeAllProducts(id)}
                        >
                          Voir les Produits Associés
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onSelect={() => downloadCsv([loan], "loan_" + id)}
                        >
                          Exporter au Format .csv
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
    </div>
  );
}
