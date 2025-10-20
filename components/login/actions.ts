"use server";

import { cookies } from "next/headers";
import jwt, { JwtPayload } from "jsonwebtoken";

export async function getUserFromCookie() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  if (!token) return null;

  try {
    const decoded: JwtPayload | string = jwt.verify(
      token,
      process.env.JWT_SIGNATURE!
    );
    console.log("User session found : ", decoded);
    return decoded; // contain userId and role
  } catch {
    return null;
  }
}

// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImFkbWluQGludmVudG9yeC5jb20iLCJzdWJfaWQiOjI0MDMzMywicm9sZSI6InN0dWRlbnQiLCJpYXQiOjE3NjA5OTMwNDQsImV4cCI6MTc2MDk5NjY0NCwiaXNzIjoiaW52ZW50b3J4LmNvbSJ9.D0if1NhTkRrx28IDKba9q-JRsFtOJp_UyCJacZ5s0Os
