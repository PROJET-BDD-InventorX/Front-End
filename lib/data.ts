import { IconBuildingWarehouse, IconShoppingCart } from "@tabler/icons-react";
import { UserPublicData } from "./types";

export const pathnames = [
  {
    title: "Accueil - README",
    path: "/",
  },
  {
    title: "Équipements",
    path: "/equipements",
  },
  {
    title: "Emprunts",
    path: "/emprunts",
  },
  {
    title: "Demandes",
    path: "/demandes",
  },
];

export const defaultPages = [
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
];

export const userData: UserPublicData = {
  email: "admin@inventorx.com",
  id: 240111,
  firstname: "Mathias",
  lastname: "Bartolas",
  //   status: "student",
  status: "manager",
};
