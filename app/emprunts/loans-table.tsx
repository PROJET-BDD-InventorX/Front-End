import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Loan } from "@/lib/types";
import { IconPhoto } from "@tabler/icons-react";
import { useContext, useEffect, useState } from "react";
import { UserPublicDataContext } from "@/app/providers";
import { loans } from "@/lib/data";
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

export function DataTable() {
  const [data, setData] = useState<Loan[]>([]);

  const userPublicDataContext = useContext(UserPublicDataContext);

  if (!userPublicDataContext) return null;

  const { userPublicData } = userPublicDataContext;

  useEffect(() => {
    // GET DATA OF LOANS BY GIVING ALL THE IDS
    // fetch("/api/products/by-ids", {
    //   method: "POST",
    //   body: JSON.stringify({ ids: selectedProducts }),
    // })
    //   .then((res) => res.json())
    //   .then(setData);

    setData(loans);
  }, []);

  return (
    <div className="overflow-hidden rounded-md border px-5">
      <Table>
        <TableHeader>
          <TableRow className="*:font-bold">
            <TableHead>Projet</TableHead>
            <TableHead>Cours</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead>Date d'Envoi</TableHead>
            <TableHead>Échéance</TableHead>
            <TableHead>Éléments</TableHead>
            <TableHead className="text-right"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((loan, index) => {
            const {
              project,
              course,
              status,
              sendingDate,
              returnDate,
              id,
              productsLength,
            } = loan;

            return (
              <TableRow key={index}>
                <TableCell className="font-medium">{project}</TableCell>
                <TableCell className="font-medium">{course}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{status}</Badge>
                </TableCell>
                <TableCell>{moment(sendingDate).format("L")}</TableCell>
                <TableCell>{moment(returnDate).format("L")}</TableCell>
                <TableCell className="font-medium">{productsLength}</TableCell>
                {/* <TableCell className="@sm/main:max-w-[200px] @xl/main:max-w-[250px]">
                  <p className="font-semibold text-[1rem]">{name}</p>
                  <p className="text-muted-foreground truncate">
                    {description}
                  </p>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary">{category}</Badge>
                </TableCell> */}
                <TableCell className="text-right">
                  {/* <Button variant="ghost" aria-label="Open menu" size="icon-sm">
                    <MoreVerticalIcon />
                  </Button> */}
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
                        <DropdownMenuItem onSelect={() => null}>
                          Copier l'Identifiant de l'Emprunt
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => null}>
                          Copier l'Identifiant du Chef de Projet
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                      <DropdownMenuSeparator />
                      <DropdownMenuGroup>
                        <DropdownMenuItem onSelect={() => null}>
                          Envoyer un Mail au Demandeur
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => null}>
                          Envoyer un Mail au Chef de Projet
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                      <DropdownMenuSeparator />
                      <DropdownMenuGroup>
                        <DropdownMenuItem onSelect={() => null}>
                          Voir les Produits Associés
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => null}>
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
