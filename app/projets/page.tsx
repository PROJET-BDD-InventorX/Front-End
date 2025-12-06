import { cookies } from "next/headers";
import Content from "./content";
import TextError from "@/components/info/TextError";
import MainContainer from "@/components/MainContainer";

export default async function Page() {
  const cookieStore = await cookies();

  const token = cookieStore.get("auth_token")?.value;

  const projectsRes = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/projects`,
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
  const projects = await projectsRes.json();

  if (!projectsRes.ok) {
    return (
      <MainContainer>
        <TextError
          text="Impossible de récupérer les projets pour le moment. Veuillez réessayer plus tard."
          error={projects.detail}
        />
      </MainContainer>
    );
  }

  return <Content data={{ projects }} />;
}
