"use server";

import { cookies } from "next/headers";

export const signIn = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  const cookieStore = await cookies();

  // Validate email format
  // const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const emailRegex = /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/gm;
  if (!emailRegex.test(email)) {
    throw new Error("Invalid email format");
  }

  const loginRes = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/users/sign_in`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ login: email, password }),
    }
  );

  const data = await loginRes.json();

  console.log("data in server action : ", data);

  if (loginRes.ok) {
    const { access_token, ...userData } = data;

    console.log("USER DATA IN SERVER ACTION : ", userData);

    if (access_token) {
      cookieStore.set({
        name: "auth_token",
        value: access_token,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 3600, // maxAge in seconds
        sameSite: true,
        path: "/",
      });

      return userData;
    } else {
      throw new Error("Sorry, there was an error.");
    }
  } else {
    // Not equal => throw an error
    throw new Error(data.detail || "Credentials don't match!");
  }
};

export const signOut = async () => {
  try {
    const cookieStore = await cookies();

    // Supprimer le cookie
    cookieStore.set("auth_token", "", {
      path: "/",
      expires: new Date(0), // expire immédiatement
    });

    return "Logged out successfully";
  } catch (err: unknown) {
    throw new Error(err instanceof Error ? err.message : "Unknown error");
  }
};
