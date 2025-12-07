// "use client";

// import { SiteHeader } from "@/components/site-header";
// import { Spinner } from "@/components/ui/spinner";
// import { useContext, useEffect, useState } from "react";
// import { notFound, useRouter } from "next/navigation";
// import {
//   CurrentProjectIDContext,
//   SelectedProductsContext,
//   UserPublicDataContext,
// } from "../../providers";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { SectionCards } from "@/components/section-cards";
// import { projects } from "@/lib/data";
// import { Project } from "@/lib/types";
// import { DataTable } from "./products-table";
// import { Button } from "@/components/ui/button";
// import { IconSend, IconX } from "@tabler/icons-react";
// import {
//   AlertDialog,
//   AlertDialogCancel,
//   AlertDialogContent,
//   AlertDialogDescription,
//   AlertDialogDestructive,
//   AlertDialogFooter,
//   AlertDialogHeader,
//   AlertDialogTitle,
//   AlertDialogTrigger,
// } from "@/components/ui/alert-dialog";

// export default function Page() {
//   const userPublicDataContext = useContext(UserPublicDataContext);
//   const currentProjectIDContext = useContext(CurrentProjectIDContext);
//   const selectedProductsContext = useContext(SelectedProductsContext);

//   const router = useRouter();

//   if (
//     !selectedProductsContext ||
//     !currentProjectIDContext ||
//     !userPublicDataContext
//   ) {
//     return (
//       <>
//         <SiteHeader />
//         <div className="flex flex-1 flex-col">
//           <div className="@container/main flex flex-1 flex-col gap-2">
//             <div className="dashboard-x-padding flex flex-col gap-4 py-4 md:gap-6 md:py-6">
//               <Spinner className="self-center" />
//               <SectionCards>
//                 <Card className="@container/card">
//                   <CardHeader>
//                     <CardTitle>Page d'Envoi de la Demande</CardTitle>
//                   </CardHeader>
//                   <CardContent>
//                     <p className="text-muted-foreground">
//                       Vous verrez ici le récapitulatif de votre demande avant
//                       envoi.
//                     </p>
//                   </CardContent>
//                 </Card>
//               </SectionCards>
//             </div>
//           </div>
//         </div>
//       </>
//     );
//   }

//   const { userPublicData } = userPublicDataContext;
//   const { currentProjectID, setCurrentProjectID } = currentProjectIDContext;
//   const { selectedProducts, setSelectedProducts } = selectedProductsContext;

//   const { status } = userPublicData ?? {};

//   const [projectData, setProjectData] = useState<Project | null>(null);
//   const [showCancelAlert, setShowCancelAlert] = useState(false);

//   useEffect(() => {
//     const projectRes = projects.find(
//       (project) => project.id == currentProjectID
//     );

//     if (projectRes) {
//       setProjectData(projectRes);
//     }
//   }, []);

//   const handleShowCancelAlert = () => {
//     setShowCancelAlert(true);
//   };

//   const handleCancel = () => {
//     setSelectedProducts([]);
//     // router.back();

//     router.replace("/equipements"); // route de fallback si pas d'historique
//   };

//   if (status == undefined)
//     return (
//       <>
//         <div className="h-screen w-screen flex">
//           <Spinner className="mx-auto my-auto size-8" />
//         </div>
//       </>
//     );

//   if (status !== "student") return notFound();

//   return (
//     <>
//       <SiteHeader />
//       <div className="flex flex-1 flex-col">
//         <div className="@container/main flex flex-1 flex-col gap-2">
//           <div className="dashboard-x-padding flex flex-col gap-4 py-4 md:gap-6 md:py-6">
//             <SectionCards>
//               <Card className="@container/card">
//                 <CardHeader>
//                   <CardTitle>Projet</CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <p className="text-muted-foreground">
//                     {projectData?.name} pour le cours de XXXXXXX
//                   </p>
//                 </CardContent>
//               </Card>
//               <Card className="@container/card">
//                 <CardHeader>
//                   <CardTitle>Échéance</CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <p className="text-muted-foreground">
//                     À rendre pour le xx/xx/xx au plus tard
//                   </p>
//                 </CardContent>
//               </Card>
//             </SectionCards>

//             <div>
//               <CardTitle className="mb-2">
//                 {selectedProducts.length ?? 0} produits sélectionnés
//               </CardTitle>
//               {selectedProducts.length > 0 && <DataTable />}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Action Buttons in foreground */}
//       {currentProjectID && (
//         <>
//           <div className="flex items-center justify-center w-full">
//             <div className="flex gap-5 bottom-15 fixed items-center">
//               <Button
//                 onClick={handleShowCancelAlert}
//                 variant="outline"
//                 className="text-md"
//               >
//                 <IconX className="size-5" />
//                 Annuler
//               </Button>
//               <Button
//                 disabled={selectedProducts.length <= 0}
//                 className="text-md"
//               >
//                 <IconSend className="size-5" />
//                 Envoyer
//               </Button>
//             </div>
//           </div>
//         </>
//       )}

//       <AlertDialog open={showCancelAlert} onOpenChange={setShowCancelAlert}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Êtes-vous sûr ?</AlertDialogTitle>
//             <AlertDialogDescription>
//               Voulez-vous vraiment supprimer la demande ? Toutes les
//               modifications seront perdues.
//             </AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter>
//             <AlertDialogCancel>Annuler</AlertDialogCancel>
//             <AlertDialogDestructive onClick={handleCancel}>
//               Supprimer
//             </AlertDialogDestructive>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//     </>
//   );
// }

import { cookies } from "next/headers";
import Content from "./content";
import TextError from "@/components/info/TextError";
import MainContainer from "@/components/MainContainer";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ ids: string; project: string }>;
}) {
  const { ids, project: project_id } = await searchParams;

  const cookieStore = await cookies();

  const token = cookieStore.get("auth_token")?.value;

  const productsRes = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/items?ids=${ids}`,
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

  console.log("PRODUITS :::", products);

  const projectRes = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_ROUTE}/projects/${project_id}/`,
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
  const project = await projectRes.json();
  console.log("PROJETS :::", project);

  if (!productsRes.ok || !projectRes.ok) {
    return (
      <MainContainer>
        <TextError
          text="Impossible de récupérer les équipements pour le moment. Veuillez réessayer plus tard."
          error={products.detail || project.detail}
        />
      </MainContainer>
    );
  }

  // return <Content data={{ products, project }} />;
  return <p>test</p>;
}
