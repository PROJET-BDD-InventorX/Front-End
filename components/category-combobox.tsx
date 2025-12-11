"use client";

import React, { useState } from "react";
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react";

import { cn } from "@/lib/utils";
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
import { Category } from "@/lib/types";

type CategoryComboboxProps = {
  selectedCategory?: number | number;
  // Value = category ID
  onChange?: (value: number | undefined) => void;
  categories: Category[];
};

export function CategoryCombobox({
  selectedCategory = undefined,
  onChange,
  categories,
}: CategoryComboboxProps) {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full sm:w-[250px] justify-between"
        >
          {selectedCategory
            ? categories.find((category) => category.id === selectedCategory)
                ?.label
            : "Catégorie"}
          <ChevronsUpDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-full sm:w-[250px] p-0">
        <Command>
          <CommandInput placeholder="Chercher une catégorie" />
          <CommandList>
            <CommandEmpty>Pas de catégorie trouvée.</CommandEmpty>
            <CommandGroup>
              {categories.map((category) => (
                <CommandItem
                  key={category.id}
                  value={category.label}
                  onSelect={(currentValue) => {
                    // Si la catégorie sélectionnée est recliquée, on la désélectionne
                    const newVal =
                      category.id === selectedCategory
                        ? undefined
                        : category.id;
                    onChange?.(newVal);
                    setOpen(false);
                  }}
                  className=""
                >
                  <CheckIcon
                    className={cn(
                      "mr-2 h-4 w-4",
                      selectedCategory === category.id
                        ? "opacity-100"
                        : "opacity-0"
                    )}
                  />
                  {category.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
