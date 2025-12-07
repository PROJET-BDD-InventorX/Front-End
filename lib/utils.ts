import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { signOut } from "./django/users";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const generateProjectValue = (name: string) => {
  if (!name) return "";
  return name
    .toLowerCase() // tout en minuscules
    .trim() // enlever les espaces début/fin
    .replace(/\s+/g, "-") // remplacer les espaces par des tirets
    .replace(/[^a-z0-9-]/g, ""); // enlever tous les caractères spéciaux sauf les tirets
};

export const logOut = async () => {
  signOut()
    .then((res) => {
      // Need to refresh in order to quit dashboard
      window.location.reload();
    })
    .catch((err) => {
      alert(err);
    });
};
