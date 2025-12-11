"use server";

import { cookies } from "next/headers";
import { fetchJsonWithErrorDetail } from "../utils";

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

  const loginFetch = fetchJsonWithErrorDetail(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/users/sign_in`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ login: email, password }),
    }
  );

  const [loginRes] = await Promise.all([loginFetch]);

  if (loginRes.ok) {
    const { access_token, ...userData } = loginRes.data;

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
    throw new Error(loginRes.errorDetail || "Credentials don't match!");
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

export const getUserData = async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  console.log("Getting user from cookie...");

  if (!token) {
    console.log("No token has been found");
    return null;
  } else {
    console.log("Token found : ", token);

    const userFetch = fetchJsonWithErrorDetail(
      `${process.env.NEXT_PUBLIC_BASE_ROUTE}/users/me`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        // next: { revalidate: 60 },
      }
    );

    const [userRes] = await Promise.all([userFetch]);

    if (!userRes.ok) {
      console.log(
        "Failed to fetch user data : ",
        userRes.errorDetail || "Unknown error"
      );
      return null;
    }

    const { data: userData } = userRes;

    console.log("userData from django : ", userData);

    return userData;
  }
};

export const getStudent = async (id: number) => {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  const userFetch = fetchJsonWithErrorDetail(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/users/get_student/${id}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const [userRes] = await Promise.all([userFetch]);

  if (userRes.ok) {
    const { data: userData } = userRes;

    console.log("USER DATA IN SERVER ACTION : ", userData);

    return userData;
  } else {
    // Not equal => throw an error
    throw new Error(
      userRes.errorDetail || "Impossible de récupérer l'utilisateur"
    );
  }
};

export const promoteUser = async (id: number) => {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  const userFetch = fetchJsonWithErrorDetail(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/users/promote`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ userid: id }),
    }
  );

  const [userRes] = await Promise.all([userFetch]);

  if (userRes.ok) {
    const { data: userData } = userRes;

    console.log("USER DATA IN SERVER ACTION : ", userData);

    return userData;
  } else {
    // Not equal => throw an error
    throw new Error(
      userRes.errorDetail || "Impossible de promouvoir l'utilisateur"
    );
  }
};
