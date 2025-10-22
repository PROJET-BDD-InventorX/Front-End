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

export const logOut = async () => {
  try {
    const logOutRes = await fetch("/api/logout", {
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
