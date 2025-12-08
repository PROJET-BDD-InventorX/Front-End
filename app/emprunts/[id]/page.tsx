import { cookies } from "next/headers";
import Content from "./content";
import TextError from "@/components/info/TextError";
import MainContainer from "@/components/MainContainer";
import { fetchJsonWithErrorDetail } from "@/lib/utils";
import { SiteHeader } from "@/components/site-header";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const cookieStore = await cookies();

  const token = cookieStore.get("auth_token")?.value;

  const loanFetch = fetchJsonWithErrorDetail(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/loans/${id}`,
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

  const [loanRes] = await Promise.all([loanFetch]);

  if (!loanRes.ok) {
    return (
      <>
        <SiteHeader />

        <MainContainer>
          <TextError
            text="Impossible de récupérer l'équipement pour le moment. Veuillez réessayer plus tard."
            error={loanRes.errorDetail || "Erreur inconnue"}
          />
        </MainContainer>
      </>
    );
  }

  const { data: loan } = loanRes;

  console.log(loanRes);
  console.log(loan);

  return <Content data={{ loan }} />;
  //   return <p>TETTEEUAEUG</p>;
}
