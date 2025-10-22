"use client";

import {
  IconBuildingWarehouse,
  IconCirclePlusFilled,
  IconMail,
  IconSend,
  IconShoppingCart,
  type Icon,
} from "@tabler/icons-react";

import IconWrap from "./IconWrap";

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
import getMenuPages from "@/lib/getMenuPages";
import { defaultPages } from "@/lib/data";
import { NavPage } from "@/lib/types";

const icons = {
  IconShoppingCart,
  IconBuildingWarehouse,
  IconSend,
};

export function NavMain() {
  const pathname = usePathname();

  const context = useContext(UserPublicDataContext);

  const [navPages, setNavPages] = useState<NavPage[]>([]);

  if (!context) {
    return (
      <SidebarGroup>
        <Spinner />
      </SidebarGroup>
    );
  }

  const { userPublicData } = context;

  useEffect(() => {
    handleNavPages();
  }, []);

  const handleNavPages = async () => {
    if (userPublicData?.status !== "student") {
      // If local status is different than students, get the pages from server action (to be sure of the user status)
      const pages = await getMenuPages();
      console.log("pages : ", pages);
      setNavPages(pages);
    } else {
      setNavPages(defaultPages);
    }
  };

  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu>
          {navPages.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                tooltip={item.title}
                isActive={pathname == item.url}
                size="custom"
              >
                <Link className="font-medium" href={item.url}>
                  {/* {item.icon && 
                  <item.icon className="size-5" />
                  
                  } */}
                  {item.icon &&
                    (() => {
                      const Icon = icons[item.icon as keyof typeof icons];
                      return Icon ? <Icon className="size-5" /> : null;
                    })()}
                  {/* {item.icon && (
                    <IconWrap icon={item.icon} size={50} stroke={5} />
                  )} */}
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
