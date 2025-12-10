"use server";

import { cookies } from "next/headers";
import { fetchJsonWithErrorDetail } from "../utils";

export const getProject = async (id: number) => {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  const projectFetch = fetchJsonWithErrorDetail(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/projects/${id}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const [projectRes] = await Promise.all([projectFetch]);

  if (projectRes.ok) {
    const { data: projectData } = projectRes;
    return projectData;
  } else {
    throw new Error(projectRes.errorDetail || "Could not fetch project data");
  }
};
