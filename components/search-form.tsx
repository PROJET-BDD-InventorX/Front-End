import { Search } from "lucide-react";

import { Label } from "@/components/ui/label";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarInput,
} from "@/components/ui/sidebar";

export function SearchForm({ ...props }: React.ComponentProps<"form">) {
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <form className="" onSubmit={handleSearch} {...props}>
      <SidebarGroup className="p-0">
        <SidebarGroupContent className="inline-flex items-center relative">
          <Label htmlFor="search" className="sr-only">
            Search
          </Label>
          <SidebarInput
            id="search"
            placeholder="Chercher un équipement"
            className="pl-8"
            enterKeyHint="search"
            type="search"
          />
          <Search className="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none" />
        </SidebarGroupContent>
      </SidebarGroup>
    </form>
  );
}
