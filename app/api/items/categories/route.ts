import { NextResponse } from "next/server";
import type { Category } from "@/lib/types";

export async function GET() {
  const categoriesRes = await fetch(
    `${process.env.BASE_ROUTE}/items/categories`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  if (!categoriesRes.ok) {
    console.warn("Failed to fetch categories data with token");
    return NextResponse.json<Category[]>([], { status: 200 });
  }

  const categoriesData = (await categoriesRes.json()) as Category[];

  return NextResponse.json<Category[]>(categoriesData, { status: 200 });
}
