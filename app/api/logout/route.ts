import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
  try {
    const cookieStore = await cookies();

    // Supprimer le cookie
    cookieStore.set("auth_token", "", {
      path: "/",
      expires: new Date(0), // expire immédiatement
    });

    return NextResponse.json("Logged out successfully");
  } catch (err) {
    return NextResponse.json(err, { status: 401 });
  }
}
