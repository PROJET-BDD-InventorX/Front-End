import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import type { User } from "@/lib/types";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  const res = await fetch(`${process.env.BASE_ROUTE}/users/managers`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    console.warn("Failed to fetch products data with token");
    return NextResponse.json<User[]>([], { status: 200 });
  }

  const resData = (await res.json()) as User[];
  console.log("productsData : ", resData);
  return NextResponse.json<User[]>(resData, { status: 200 });
}
