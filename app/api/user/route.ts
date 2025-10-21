import { UserPublicData } from "@/lib/types";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token");

  // GET USER DATA FROM DB
  const userData: UserPublicData = {
    email: "admin@inventorx.com",
    id: 240111,
    firstname: "Mathias",
    lastname: "Bartolas",
    status: "student",
  };

  if (!token) {
    return NextResponse.json("No cookie has been found", { status: 404 });
  }

  return NextResponse.json(userData);
}
