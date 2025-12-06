"use server";

import { cookies } from "next/headers";

export async function getUserFromCookie() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  console.log("Getting user from cookie...");

  if (!token) {
    console.log("No token has been found");
    return null;
  } else {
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

    console.log(userRes);

    if (!userRes.ok) {
      console.warn("Failed to fetch user data with token");
      return null;
    }

    const userData = await userRes.json();

    console.log("userData : ", userData);

    return userData;
  }
}
