import { cookies } from "next/headers";
import Content from "./content";
import TextError from "@/components/info/TextError";
import MainContainer from "@/components/MainContainer";
import { SiteHeader } from "@/components/site-header";

export default async function Page() {
  const cookieStore = await cookies();

  const token = cookieStore.get("auth_token")?.value;

  const managersRes = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/users/managers`,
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
  const managers = await managersRes.json();

  if (!managersRes.ok) {
    return (
      <>
        <SiteHeader />

        <MainContainer>
          <TextError
            text="Impossible de récupérer les équipements pour le moment. Veuillez réessayer plus tard."
            error={managers.detail}
          />
        </MainContainer>
      </>
    );
  }

  return <Content data={{ managers }} />;
}
