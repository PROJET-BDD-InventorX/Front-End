"use client";

import React, { useContext, useEffect } from "react";

import { NavMain } from "@/components/nav-main";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";

import { ProjectCombobox } from "./project-combobox";
import LogoLine from "./logo-line";
import Link from "next/link";
import { UserPublicDataContext } from "@/app/providers";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const userPublicDataContext = useContext(UserPublicDataContext);
  const { userPublicData } = userPublicDataContext || {};
  const { status } = userPublicData || {};

  useEffect(() => {
    console.log("userPublicData : ", userPublicData);
  });

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
              size="lg"
            >
              <Link href={"/"}>
                <LogoLine />
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        {status == "student" && (
          <SidebarGroup>
            <SidebarGroupContent>
              <Separator className="mb-4" />
              <ProjectCombobox />
              <Separator className="mt-4" />
            </SidebarGroupContent>
          </SidebarGroup>
        )}
        <NavMain />
      </SidebarContent>

      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  );
}
