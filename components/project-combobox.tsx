"use client";

import React, { useEffect, useState } from "react";
import { useContext } from "react";
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react";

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
import { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ProjectCombobox() {
  const [open, setOpen] = useState(false);

  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState<Project[]>([]);

  const context = useContext(CurrentProjectIDContext);

  useEffect(() => {
    if (!context) return;

    fetch("/api/projects", {
      method: "GET",
    })
      .then((res) => res.json())
      .then((projects: Project[]) => {
        setProjects(projects);
        setLoading(false);
      })
      .catch((error) => {
        alert(error);
      });
  }, []);

  if (!context)
    return (
      <div className="flex items-center justify-center">
        <Spinner />
      </div>
    );

  const { currentProjectID, setCurrentProjectID } = context;

  const handleSetCurrentProject = (id: number) => {
    if (typeof id === "undefined") {
      setCurrentProjectID(null);
      setOpen(false);
      return;
    }
    setCurrentProjectID(currentProjectID === id ? null : id);
    setOpen(false);
  };

  if (loading) return <Spinner className="mx-auto" />;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between"
        >
          {currentProjectID
            ? projects.find((project) => project.id === currentProjectID)?.title
            : "Projet"}
          <ChevronsUpDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-full p-0">
        <Command>
          <CommandInput placeholder="Chercher un projet" />
          <CommandList>
            <CommandEmpty>Pas de projet trouvé.</CommandEmpty>
            <CommandGroup>
              {projects.map((project) => (
                <CommandItem
                  key={project.id}
                  value={project.title}
                  onSelect={() => {
                    handleSetCurrentProject(project.id);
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
                  {project.title}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
