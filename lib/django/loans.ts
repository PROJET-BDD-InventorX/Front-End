"use server";

import { cookies } from "next/headers";
import { fetchJsonWithErrorDetail } from "../utils";

type selectedProduct = {
  id: number;
  quantity: number;
};

export const createLoan = async ({
  project,
  selectedProducts,
  wished_start_date,
  wished_end_date,
}: {
  project: number;
  selectedProducts: selectedProduct[];
  wished_start_date: Date;
  wished_end_date: Date;
}) => {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  const createFetch = fetchJsonWithErrorDetail(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/loans/create`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        project_id: project,
        items: selectedProducts,
        wished_start_date,
        wished_end_date,
      }),
    }
  );

  const [createRes] = await Promise.all([createFetch]);

  if (!createRes.ok) {
    throw new Error(createRes.errorDetail || "Sorry, there was an error.");
  }

  const { data } = createRes;

  return data;
};
