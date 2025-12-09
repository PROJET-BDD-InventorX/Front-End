import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import type { Product } from "@/lib/types";

export async function GET(request: NextRequest) {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  const searchParams = request.nextUrl.searchParams;

  const ids = searchParams.get("ids"); // ids des produits séparés par des virgules

  const productsRes = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/items${ids ? `?ids=${ids}` : ""}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      // next: { revalidate: 60 },
    }
  );

  if (!productsRes.ok) {
    console.warn("Failed to fetch products data with token");
    return NextResponse.json<Product[]>([], { status: 200 });
  }

  const productsData = (await productsRes.json()) as Product[];
  return NextResponse.json<Product[]>(productsData, { status: 200 });
}
