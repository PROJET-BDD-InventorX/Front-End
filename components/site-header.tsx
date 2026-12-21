"use client";

import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { pathnames } from "@/lib/data";

import { usePathname } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { MoreVerticalIcon } from "lucide-react";

export function SiteHeader({
  rightCorner,
  dropdownMenuContent,
}: {
  rightCorner?: React.ReactNode;
  dropdownMenuContent?: React.ReactNode;
}) {
  const pathname = usePathname();

  let title: string | undefined;

  // Try to find exact match
  const pathItem = pathnames.find((item) => item.path === pathname);

  // If no exact match, try to match dynamic routes
  if (!pathItem) {
    // Check if pathname matches /emprunts/[id] pattern
    const empruntMatch = pathname.match(/^\/emprunts\/(\d+)$/);
    if (empruntMatch) {
      const id = empruntMatch[1];
      const baseItem = pathnames.find((item) => item.path === "/emprunts/[id]");
      title = baseItem?.title.replace("[id]", id);
    }
  } else {
    title = pathItem.title;
  }

  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-4"
        />
        <h1 className="text-base font-medium leading-4">{title}</h1>
      </div>
      {rightCorner && <div className="mx-4">{rightCorner}</div>}
      {dropdownMenuContent && (
        <div className="mx-4">
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" aria-label="Open menu" size="icon-sm">
                <MoreVerticalIcon />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-40 **:leading-4" align="end">
              {dropdownMenuContent}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}
    </header>
  );
}
