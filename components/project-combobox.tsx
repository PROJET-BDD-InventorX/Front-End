"use client";

import * as React from "react";
import { useContext, useEffect } from "react";
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react";

import { cn, generateProjectValue } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CurrentProjectIDContext } from "@/app/providers";
import { Spinner } from "./ui/spinner";
import { projects } from "@/lib/data";

// bug avec id = 0 du au currentProjectID ? (considère donc 0 comme false)
// const projects = [
//   {
//     value: "project-bdd-1",
//     label: "Projet BDD 1",
//     id: 1,
//   },
//   {
//     value: "water-matters",
//     label: "Water Matters",
//     id: 2,
//   },
//   {
//     value: "project-bdd-2",
//     label: "Projet BDD 2",
//     id: 3,
//   },
// ];

export function ProjectCombobox() {
  const [open, setOpen] = React.useState(false);

  const context = useContext(CurrentProjectIDContext);

  if (!context)
    return (
      <div className="flex items-center justify-center">
        <Spinner />
      </div>
    );

  const { currentProjectID, setCurrentProjectID } = context;

  const handleSetCurrentProject = (projectValue: string) => {
    const projectID = projects.find(
      (project) => generateProjectValue(project.name) === projectValue
    )?.id;
    // Only treat undefined as "not found" — avoid falsy check so id = 0 is valid
    if (typeof projectID === "undefined") {
      setCurrentProjectID(null);
      setOpen(false);
      return;
    }
    setCurrentProjectID(currentProjectID === projectID ? null : projectID);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[200px] justify-between"
        >
          {currentProjectID
            ? projects.find((project) => project.id === currentProjectID)?.name
            : "Projet"}
          <ChevronsUpDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandInput placeholder="Chercher un projet" />
          <CommandList>
            <CommandEmpty>Pas de projet trouvé.</CommandEmpty>
            <CommandGroup>
              {projects.map((project) => (
                <CommandItem
                  key={project.id}
                  value={generateProjectValue(project.name)}
                  onSelect={(currentValue) => {
                    handleSetCurrentProject(currentValue);
                  }}
                >
                  <CheckIcon
                    className={cn(
                      "mr-2 h-4 w-4",
                      currentProjectID === project.id
                        ? "opacity-100"
                        : "opacity-0"
                    )}
                  />
                  {project.name}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
