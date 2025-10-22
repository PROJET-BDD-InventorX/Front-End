"use server";

import { IconBuildingWarehouse, IconShoppingCart } from "@tabler/icons-react";
import jwt, { JwtPayload } from "jsonwebtoken";
import { cookies } from "next/headers";
import { UserPublicData } from "./types";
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

  const managerPages = [
    {
      title: "Équipements",
      url: "/equipements",
      icon: "IconBuildingWarehouse",
    },
    {
      title: "Emprunts",
      url: "/emprunts",
      icon: "IconShoppingCart",
    },
    {
      title: "Demandes",
      url: "/demandes",
      icon: "IconSend",
    },
  ];

  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  if (!token) {
    console.log("No token has been found");
    return defaultPages;
  }

  console.log("Token found : ", token);

  try {
    const decoded: JwtPayload | string = jwt.verify(
      token,
      process.env.JWT_SIGNATURE!
    );
    console.log("User session found : ", decoded);

    // GET USER DATA FROM DB WITH ID

    if (userData.status == "manager") {
      return managerPages;
    }

    return defaultPages;
  } catch (err) {
    console.warn(err);
    return defaultPages;
  }
}
