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
  const cookieStore = await cookies();

  const token = cookieStore.get("auth_token")?.value;

  const { id } = await params;

  const studentsFetch = fetchJsonWithErrorDetail(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/users?project=${id}`,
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

  const [studentsRes] = await Promise.all([studentsFetch]);

  if (!studentsRes.ok) {
    return (
      <>
        <SiteHeader />

        <MainContainer>
          <TextError
            text="Impossible de récupérer les étudiants pour le moment. Veuillez réessayer plus tard."
            error={studentsRes.errorDetail || "Erreur inconnue"}
          />
        </MainContainer>
      </>
    );
  }

  const { data: students } = studentsRes;

  return <Content data={{ students }} />;
}
