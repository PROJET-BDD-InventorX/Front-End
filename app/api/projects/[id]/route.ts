import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import type { Project } from "@/lib/types";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  const { id } = params; // project_id

  const projectsRes = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/projects/${id}/`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      next: { revalidate: 60 },
    }
  );

  if (!projectsRes.ok) {
    console.warn("Failed to fetch project data with token");
    return NextResponse.json<Project[]>([], { status: 200 });
  }

  const projectsData = (await projectsRes.json()) as Project[];
  console.log(projectsData);

  return NextResponse.json<Project[]>(projectsData, { status: 200 });
}
