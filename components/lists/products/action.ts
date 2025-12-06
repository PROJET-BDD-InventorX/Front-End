"use server";

import { Product } from "@/lib/types";
import { cookies } from "next/headers";

export async function getProducts(): Promise<Product[]> {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  if (!token) {
    console.log("No token has been found, returning public products");
    // Return only public products if no token
    return [];
  }

  const productsRes = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/items`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!productsRes.ok) {
    console.warn("Failed to fetch products data with token");
    return [];
  }

  const productsData = await productsRes.json();

  // console.log("productsData : ", productsData);

  return productsData;
}
