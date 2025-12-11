"use server";

import { cookies } from "next/headers";
import { fetchJsonWithErrorDetail } from "../utils";

export const reviewRequest = async ({
  id,
  data,
}: {
  id: number;
  data: {
    decision: "denied" | "validated" | null;
    comment: string | null;
    start_date?: Date;
    end_date?: Date;
    items_update?: { id: number; quantity: number | undefined }[];
  };
}) => {
  //     decision = data.get("decision") #string
  // comment = data.get("comment", "") #string
  // startdate_str = data.get("start_date") #date
  // enddate_str = data.get("end_date")#date

  //   decision: "denied", "validated", None;

  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  const requestFetch = fetchJsonWithErrorDetail(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/request/review/${id}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    }
  );

  const [requestRes] = await Promise.all([requestFetch]);

  if (requestRes.ok) {
    const { data: requestData } = requestRes;
    return requestData;
  } else {
    throw new Error(requestRes.errorDetail || "Could not update request");
  }
};
