import { cookies } from "next/headers";
import Content from "./content";
import TextError from "@/components/info/TextError";
import MainContainer from "@/components/MainContainer";

export default async function Page() {
  const cookieStore = await cookies();

  const token = cookieStore.get("auth_token")?.value;

  const productsRes = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/items`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      next: {
        revalidate: 60,
      },
    }
  );
  const products = await productsRes.json();

  console.log(products);

  const categoriesRes = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/items/categories`,
    {
      next: {
        revalidate: 60,
      },
    }
  );
  const categories = await categoriesRes.json();

  if (!productsRes.ok || !categoriesRes.ok) {
    return (
      <MainContainer>
        <TextError
          text="Impossible de récupérer les équipements pour le moment. Veuillez réessayer plus tard."
          error={products.detail || categories.detail}
        />
      </MainContainer>
    );
  }

  return <Content data={{ products, categories }} />;
}
