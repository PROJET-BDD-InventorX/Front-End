import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import type { Product } from "@/lib/types";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  const productsRes = await fetch(`${process.env.BASE_ROUTE}/items`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!productsRes.ok) {
    console.warn("Failed to fetch products data with token");
    return NextResponse.json<Product[]>([], { status: 200 });
  }

  const productsData = (await productsRes.json()) as Product[];
  console.log("productsData : ", productsData);
  return NextResponse.json<Product[]>(productsData, { status: 200 });
}
