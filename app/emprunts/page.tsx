import { cookies } from "next/headers";
import Content from "./content";
import TextError from "@/components/info/TextError";
import MainContainer from "@/components/MainContainer";
import { fetchJsonWithErrorDetail } from "@/lib/utils";
import { SiteHeader } from "@/components/site-header";

export default async function Page() {
  const cookieStore = await cookies();

  const token = cookieStore.get("auth_token")?.value;

  const loansFetch = fetchJsonWithErrorDetail(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/loans`,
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

  const [loansRes] = await Promise.all([loansFetch]);

  if (!loansRes.ok) {
    return (
      <>
        <SiteHeader />

        <MainContainer>
          <TextError
            text="Impossible de récupérer les équipements pour le moment. Veuillez réessayer plus tard."
            error={loansRes.errorDetail || "Erreur inconnue"}
          />
        </MainContainer>
      </>
    );
  }

  const { data: loans } = loansRes;

  console.log(loansRes);

  return <Content data={{ loans }} />;
}
