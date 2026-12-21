"use server";

import { cookies } from "next/headers";
import { NavPage } from "./types";
import { defaultPages } from "./data";

export default async function getMenuPages() {
  const managerPages: NavPage[] = [
    {
      title: "Équipements",
      url: "/equipements",
      icon: "IconBuildingWarehouse",
      group: 1,
    },
    {
      title: "Emprunts",
      url: "/emprunts",
      icon: "IconShoppingCart",
      group: 1,
    },
    {
      title: "Demandes",
      url: "/demandes",
      icon: "IconSend",
      group: 1,
    },
    {
      title: "Responsables",
      url: "/responsables",
      icon: "IconUserCog",
      group: 2,
    },
    {
      title: "Projets",
      url: "/projets",
      icon: "IconUsers",
      group: 2,
    },
  ];

  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  if (!token) {
    return defaultPages;
  }

  const userRes = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/users/me`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!userRes.ok) {
    console.warn("Failed to fetch user data with token");
    return defaultPages;
  }

  const userData = await userRes.json();

  if (userData.status == "manager") {
    return managerPages;
  }

  return defaultPages;
}
