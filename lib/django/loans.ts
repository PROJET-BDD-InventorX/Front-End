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

export const getLoan = async (id: number, signal?: AbortSignal) => {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  const loanFetch = fetchJsonWithErrorDetail(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/loans/${id}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      signal,
    }
  );

  const [loanRes] = await Promise.all([loanFetch]);

  if (loanRes.ok) {
    const { data: loanData } = loanRes;
    console.log("loanRes in getLoan: ", loanData);

    return loanData;
  } else {
    throw new Error(loanRes.errorDetail || "Could not fetch loan data");
  }
};

export const makeLoanActive = async (id: number) => {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  const loanFetch = fetchJsonWithErrorDetail(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/loans/make_active/${id}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const [loanRes] = await Promise.all([loanFetch]);

  if (loanRes.ok) {
    const { data: loanData } = loanRes;
    console.log("loanRes in getLoan: ", loanData);

    return loanData;
  } else {
    throw new Error(loanRes.errorDetail || "Could not fetch loan data");
  }
};

export const makeLoanReturned = async ({
  id,
  damaged_copies,
}: {
  id: number;
  damaged_copies: number[];
}) => {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  const loanFetch = fetchJsonWithErrorDetail(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/loans/return/${id}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ damaged_copies }),
    }
  );

  const [loanRes] = await Promise.all([loanFetch]);

  if (loanRes.ok) {
    const { data: loanData } = loanRes;
    console.log("loanRes in getLoan: ", loanData);

    return loanData;
  } else {
    throw new Error(loanRes.errorDetail || "Could not fetch loan data");
  }
};
