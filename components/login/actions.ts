"use server";

import { cookies } from "next/headers";
import jwt, { JwtPayload } from "jsonwebtoken";
import { UserPublicData } from "@/lib/types";
import { userData } from "@/lib/data";

export async function getUserFromCookie() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  if (!token) {
    console.log("No token has been found");
    return null;
  }

  console.log("Token found : ", token);

  try {
    const decoded: JwtPayload | string = jwt.verify(
      token,
      process.env.JWT_SIGNATURE!
    );
    console.log("User session found : ", decoded);

    // const userRes = await fetch(
    //   `${process.env.NEXT_PUBLIC_BASE_URL}/api/user`,
    //   {
    //     method: "GET",
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //   }
    // );

    // const userData = await userRes.json();

    // console.log("Get more data from db : ", userData);

    // if (userRes.ok) {
    //   return userData;
    // } else {
    //   return null;
    // }

    // GET USER DATA FROM DB WITH ID
    // const userData: UserPublicData = {
    //   email: "admin@inventorx.com",
    //   id: 240111,
    //   firstname: "Mathias",
    //   lastname: "Bartolas",
    //   status: "student",
    // };

    console.log("User has been found : ", userData);

    return userData;

    // return decoded; // contain userId and role
  } catch (err) {
    console.warn(err);
    return null;
  }
}

// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImFkbWluQGludmVudG9yeC5jb20iLCJzdWJfaWQiOjI0MDMzMywicm9sZSI6InN0dWRlbnQiLCJpYXQiOjE3NjA5OTMwNDQsImV4cCI6MTc2MDk5NjY0NCwiaXNzIjoiaW52ZW50b3J4LmNvbSJ9.D0if1NhTkRrx28IDKba9q-JRsFtOJp_UyCJacZ5s0Os
