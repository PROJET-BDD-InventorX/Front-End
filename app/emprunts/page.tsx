import { cookies } from "next/headers";
import Content from "./content";
import TextError from "@/components/info/TextError";
import MainContainer from "@/components/MainContainer";

export default async function Page() {
  const cookieStore = await cookies();

  const token = cookieStore.get("auth_token")?.value;

  const loansRes = await fetch(`${process.env.NEXT_PUBLIC_BASE_ROUTE}/loans`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    next: {
      revalidate: 60,
    },
  });
  const loans = await loansRes.json();

  console.log(loans);

  if (!loansRes.ok) {
    return (
      <MainContainer>
        <TextError
          text="Impossible de récupérer les équipements pour le moment. Veuillez réessayer plus tard."
          error={loans.detail}
        />
      </MainContainer>
    );
  }

  return <Content data={{ loans }} />;
}
