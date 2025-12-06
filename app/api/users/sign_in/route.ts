import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { createAccessToken } from "@/lib/utils";
import { userData } from "@/lib/data";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { email, password } = body;

    const cookieStore = await cookies();

    // Validate email format
    // const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailRegex = /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/gm;
    if (!emailRegex.test(email)) {
      return NextResponse.json("Invalid email format", { status: 400 });
    }

    const loginRes = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_ROUTE}/users/sign_in`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ login: email, password }),
        // body: new URLSearchParams({ login: email, password }),
      }
    );

    console.log(loginRes);

    const data = await loginRes.json();

    console.log(data);

    if (loginRes.ok) {
      if (data.access_token) {
        cookieStore.set({
          name: "auth_token",
          value: data.access_token,
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          maxAge: 3600, // maxAge in seconds
          sameSite: true,
          path: "/",
        });

        return NextResponse.json({ success: true, user: userData });
      } else {
        return NextResponse.json("Sorry, there was an error.", {
          status: 400,
        });
      }
    } else {
      // Not equal => throw an error
      return NextResponse.json("Credentials don't match!", { status: 401 });
    }
  } catch (err) {
    console.log(err);
    return NextResponse.json("There was an error...", { status: 400 });
  }
}
