import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import type { Project } from "@/lib/types";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  const projectsRes = await fetch(`${process.env.BASE_ROUTE}/projects`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!projectsRes.ok) {
    console.warn("Failed to fetch products data with token");
    return NextResponse.json<Project[]>([], { status: 200 });
  }

  const projectsData = (await projectsRes.json()) as Project[];
  console.log("productsData : ", projectsData);
  return NextResponse.json<Project[]>(projectsData, { status: 200 });
}
