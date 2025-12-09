"use server";

import jwt, { JwtPayload } from "jsonwebtoken";
import { cookies } from "next/headers";
import { NavPage } from "./types";
import { defaultPages, userData } from "./data";

export default async function getMenuPages() {
  //   const defaultPages = [
  //     {
  //       title: "Équipements",
  //       url: "/equipements",
  //       icon: IconBuildingWarehouse,
  //     },
  //     {
  //       title: "Emprunts",
  //       url: "/emprunts",
  //       icon: IconShoppingCart,
  //     },
  //   ];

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
    console.log("No token has been found");
    return defaultPages;
  }

  console.log("Token found : ", token);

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

  console.log("userData : ", userData);

  if (userData.status == "manager") {
    return managerPages;
  }

  return defaultPages;

  // try {
  //   // const decoded: JwtPayload | string = jwt.verify(
  //   //   token,
  //   //   process.env.JWT_SIGNATURE!
  //   // );
  //   // console.log("User session found : ", decoded);

  //   // GET USER DATA FROM DB WITH ID

  //   if (userData.status == "manager") {
  //     return managerPages;
  //   }

  //   return defaultPages;
  // } catch (err) {
  //   console.warn(err);
  //   return defaultPages;
  // }
}
