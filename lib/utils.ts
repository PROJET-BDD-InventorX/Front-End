import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const jwt = require("jsonwebtoken");
export const createAccessToken = ({
  // email,
  id,
  status,
}: {
  // email: string;
  id: number;
  status: "student" | "manager";
}) => {
  const token = jwt.sign(
    // { email, sub_id: id, role: status },
    { sub_id: id, role: status },
    process.env.JWT_SIGNATURE,
    {
      expiresIn: "1h",
      algorithm: "HS256",
      issuer: "inventorx.com",
    }
  );

  return token;
};

export const generateProjectValue = (name: string) => {
  return name
    .toLowerCase() // tout en minuscules
    .trim() // enlever les espaces début/fin
    .replace(/\s+/g, "-") // remplacer les espaces par des tirets
    .replace(/[^a-z0-9-]/g, ""); // enlever tous les caractères spéciaux sauf les tirets
};

export const logOut = async () => {
  try {
    const logOutRes = await fetch("/api/users/logout", {
      method: "POST",
    });

    if (logOutRes.ok) {
      // need to refresh in order to quit dashboard
      window.location.reload();
    } else {
      // error with /logout api call
      alert(logOutRes);
    }
  } catch (err) {
    console.warn(err);
    alert("Error");
  }
};
