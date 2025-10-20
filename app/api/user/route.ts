import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token");

  console.log(token);

  if (!token) {
    return NextResponse.json(
      { message: "❌ Aucun cookie trouvé." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    message: "✅ Cookie trouvé !",
    cookie: token,
  });
}
