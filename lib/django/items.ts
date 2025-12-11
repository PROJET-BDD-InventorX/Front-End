"use server";

import { cookies } from "next/headers";
import { fetchJsonWithErrorDetail } from "../utils";

export const getCopiesByLoan = async (id: number) => {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  const itemsFetch = fetchJsonWithErrorDetail(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/items/loan/${id}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const [itemsRes] = await Promise.all([itemsFetch]);

  if (itemsRes.ok) {
    const { data: itemsData } = itemsRes;
    console.log("loanRes in getLoan: ", itemsData);

    return itemsData;
  } else {
    throw new Error(itemsRes.errorDetail || "Could not fetch loan data");
  }
};
