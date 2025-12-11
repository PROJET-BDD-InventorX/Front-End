import { cookies } from "next/headers";
import Content from "./content";
import TextError from "@/components/info/TextError";
import MainContainer from "@/components/MainContainer";
import { fetchJsonWithErrorDetail } from "@/lib/utils";
import { SiteHeader } from "@/components/site-header";
import BackButton from "@/components/backButton";

export default async function Page({}: {}) {
  const cookieStore = await cookies();

  const token = cookieStore.get("auth_token")?.value;

  // pending = 0
  // processed = 1

  const loansFetch = fetchJsonWithErrorDetail(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/loans?request_status=0`,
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
            text="Impossible de récupérer les demandes pour le moment. Veuillez réessayer plus tard."
            error={loansRes.errorDetail || "Erreur inconnue"}
          />
        </MainContainer>
      </>
    );
  }

  const { data: loans } = loansRes;

  return <Content data={{ loans }} />;
}
