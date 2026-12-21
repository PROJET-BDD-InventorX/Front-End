"use client";

import {
  IconBuildingWarehouse,
  IconSend,
  IconShoppingCart,
  IconUserCog,
  IconUsers,
} from "@tabler/icons-react";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useContext, useEffect, useState } from "react";

import { UserPublicDataContext } from "@/app/providers";

import { Spinner } from "./ui/spinner";
import { Separator } from "./ui/separator";

import getMenuPages from "@/lib/getMenuPages";
import { defaultPages } from "@/lib/data";
import { NavPage } from "@/lib/types";

const icons = {
  IconShoppingCart,
  IconBuildingWarehouse,
  IconSend,
  IconUserCog,
  IconUsers,
};

export function NavMain() {
  const pathname = usePathname();

  const context = useContext(UserPublicDataContext);

  const [navPages1, setNavPages1] = useState<NavPage[]>([]);
  const [navPages2, setNavPages2] = useState<NavPage[]>([]);

  const [loading, setLoading] = useState(true);

  const status = context?.userPublicData?.status;

  useEffect(() => {
    if (!context) return;

    const handleGetNavPages = async () => {
      if (status !== "student") {
        // If local status is different than students, get the pages from server action (to be sure of the user status)
        const pages: NavPage[] = await getMenuPages();

        // group 1:
        const navPages1 = pages.filter((page) => page.group === 1);
        setNavPages1(navPages1);

        // group 2:
        const navPages2 = pages.filter((page) => page.group === 2);
        setNavPages2(navPages2);
      } else {
        setNavPages1(defaultPages);
      }

      setLoading(false);
    };

    handleGetNavPages();
  }, []);

  if (!context) {
    return (
      <SidebarGroup>
        <Spinner />
      </SidebarGroup>
    );
  }

  if (loading) return <Spinner className="self-center mt-5" />;

  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu>
          {navPages1.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                tooltip={item.title}
                isActive={pathname == item.url}
                size="custom"
              >
                <Link className="font-medium" href={item.url}>
                  {item.icon &&
                    (() => {
                      const Icon = icons[item.icon as keyof typeof icons];
                      return Icon ? <Icon className="size-5" /> : null;
                    })()}
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
          {status == "manager" && (
            <>
              <Separator className="my-3" />
              {navPages2.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    tooltip={item.title}
                    isActive={pathname == item.url}
                    size="custom"
                  >
                    <Link className="font-medium" href={item.url}>
                      {item.icon &&
                        (() => {
                          const Icon = icons[item.icon as keyof typeof icons];
                          return Icon ? <Icon className="size-5" /> : null;
                        })()}
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </>
          )}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
