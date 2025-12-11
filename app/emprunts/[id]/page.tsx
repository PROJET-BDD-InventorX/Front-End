import { cookies } from "next/headers";
import Content from "./content";
import TextError from "@/components/info/TextError";
import MainContainer from "@/components/MainContainer";
import { fetchJsonWithErrorDetail } from "@/lib/utils";
import { SiteHeader } from "@/components/site-header";
import BackButton from "@/components/backButton";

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

  const itemsFetch = fetchJsonWithErrorDetail(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/items/loan/${id}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const [loanRes, itemsRes] = await Promise.all([loanFetch, itemsFetch]);

  if (!loanRes.ok || !itemsRes.ok) {
    return (
      <>
        <SiteHeader />

        <MainContainer>
          <TextError
            text="Impossible de récupérer les emprunts pour le moment. Veuillez réessayer plus tard."
            error={
              loanRes.errorDetail || itemsRes.errorDetail || "Erreur inconnue"
            }
          />
        </MainContainer>
      </>
    );
  }

  const { data: loan } = loanRes;
  const { data: productsWithCopies } = itemsRes;

  console.log("LOAN RES : ", loan);
  console.log("PRODUCTSWITHCOPIES : ", productsWithCopies);

  const { project_id } = loan;

  const projectFetch = fetchJsonWithErrorDetail(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/projects/${project_id}`,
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

  const [projectRes] = await Promise.all([projectFetch]);

  if (!projectRes.ok) {
    return (
      <>
        <SiteHeader />
        <MainContainer>
          <BackButton />

          <TextError
            text="Impossible de récupérer le projet pour le moment. Veuillez réessayer plus tard."
            error={projectRes.errorDetail || "Erreur inconnue"}
          />
        </MainContainer>
      </>
    );
  }

  const { data: project } = projectRes;

  return <Content data={{ loan, project, productsWithCopies }} />;
}
