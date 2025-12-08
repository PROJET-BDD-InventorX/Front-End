import { cookies } from "next/headers";
import Content from "./content";
import TextError from "@/components/info/TextError";
import MainContainer from "@/components/MainContainer";
import { fetchJsonWithErrorDetail } from "@/lib/utils";
import { SiteHeader } from "@/components/site-header";

export default async function Page() {
  const cookieStore = await cookies();

  const token = cookieStore.get("auth_token")?.value;

  // ?available=1

  const productsFetch = fetchJsonWithErrorDetail(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/items`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      // next: {
      //   revalidate: 60,
      // },
    }
  );

  const categoriesFetch = fetchJsonWithErrorDetail(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/items/categories`,
    {
      // next: { revalidate: 60 },
    }
  );

  const [productsRes, categoriesRes] = await Promise.all([
    productsFetch,
    categoriesFetch,
  ]);

  if (!productsRes.ok || !categoriesRes.ok) {
    return (
      <>
        <SiteHeader />

        <MainContainer>
          <TextError
            text="Impossible de récupérer les équipements pour le moment. Veuillez réessayer plus tard."
            error={productsRes.errorDetail || categoriesRes.errorDetail}
          />
        </MainContainer>
      </>
    );
  }

  const { data: products } = productsRes;
  const { data: categories } = categoriesRes;

  return <Content data={{ products, categories }} />;
}
