import { ProductItem, Project, UserPublicData } from "./types";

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
  {
    title: "Équipements / Envoi de la demande",
    path: "/equipements/envoi-de-la-demande",
  },
  { title: "Compte", path: "/compte" },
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

// {
//   value: "project-bdd-1",
//   label: "Projet BDD 1",
//   id: 1,
// },
// {
//   value: "water-matters",
//   label: "Water Matters",
//   id: 2,
// },
// {
//   value: "project-bdd-2",
//   label: "Projet BDD 2",
//   id: 3,
// },

export const projects: Project[] = [
  {
    name: "Projet BDD 1",
    id: 1,
    description: "Ceci est la description du projet",
    respID: 24001,
  },
  {
    name: "Water Matters",
    id: 2,
    description: "Description de Water Matters",
    respID: 24001,
  },
  {
    name: "Projet BDD 2",
    id: 3,
    description: "Ceci est la description du projet 0",
    respID: 24003,
  },
];

export const userData: UserPublicData = {
  email: "admin@inventorx.com",
  id: 240111,
  firstname: "Mathias",
  lastname: "Bartolas",
  //   status: "student",
  status: "manager",
  projects: projects.length,
};

export const products: ProductItem[] = [
  {
    name: "Arduino Uno",
    category: "Microcontroleur",
    description: "Carte de développement standard pour projets IoT",
    quantity: 2,
    image: null,
    id: 1,
  },
  {
    name: "Arduino Mega 2560",
    category: "Microcontroleur",
    description: "Version avec plus d’entrées/sorties",
    quantity: 3,
    image: null,
    id: 2,
  },
  {
    name: "Arduino Mega 2560",
    category: "Microcontroleur",
    description: "Version avec plus d’entrées/sorties",
    quantity: 3,
    image: null,
    id: 3,
  },
  {
    name: "Arduino Mega 2560",
    category: "Microcontroleur",
    description: "Version avec plus d’entrées/sorties",
    quantity: 3,
    image: null,
    id: 4,
  },
  {
    name: "Arduino Mega 2560",
    category: "Microcontroleur",
    description: "Version avec plus d’entrées/sorties",
    quantity: 3,
    image: null,
    id: 5,
  },
  {
    name: "Arduino Mega 2560",
    category: "Microcontroleur",
    description: "Version avec plus d’entrées/sorties",
    quantity: 3,
    image: null,
    id: 6,
  },
  {
    name: "Arduino Mega 2560",
    category: "Microcontroleur",
    description: "Version avec plus d’entrées/sorties",
    quantity: 3,
    image: null,
    id: 7,
  },
  {
    name: "Arduino Mega 2560",
    category: "Microcontroleur",
    description: "Version avec plus d’entrées/sorties",
    quantity: 3,
    image: null,
    id: 8,
  },
  {
    name: "Arduino Mega 2560",
    category: "Microcontroleur",
    description: "Version avec plus d’entrées/sorties",
    quantity: 3,
    image: null,
    id: 9,
  },
  {
    name: "Arduino Mega 2560",
    category: "Microcontroleur",
    description: "Version avec plus d’entrées/sorties",
    quantity: 3,
    image: null,
    id: 10,
  },
  {
    name: "Arduino Mega 2560",
    category: "Microcontroleur",
    description: "Version avec plus d’entrées/sorties",
    quantity: 3,
    image: null,
    id: 11,
  },
  {
    name: "Arduino Mega 2560",
    category: "Microcontroleur",
    description: "Version avec plus d’entrées/sorties",
    quantity: 3,
    image: null,
    id: 112,
  },
];
