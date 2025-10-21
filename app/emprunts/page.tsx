"use client";

import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import { SectionCards } from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { useContext, useEffect } from "react";
import { UserPublicDataContext } from "../providers";
import { Spinner } from "@/components/ui/spinner";

export default function Page() {
  const context = useContext(UserPublicDataContext);

  if (!context) {
    // Context is not available yet; render a simple loading state to avoid runtime errors
    return (
      <>
        {/* <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <p>Loading...</p>
            </div>
          </div>
        </div> */}
      </>
    );
  }
  const { userPublicData, setUserPublicData } = context;

  return (
    <>
      <SiteHeader />
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <SectionCards />
            <div className="dashboard-x-padding">
              <ChartAreaInteractive />
            </div>
            {/* <DataTable data={data} /> */}
            {/* <p>USER : </p>
            <p>email: {userPublicData.email}</p>
            <p>id: {userPublicData.id}</p>

            <button
              onClick={() =>
                setUserPublicData((prev) => ({ ...prev, id: prev.id + 1 }))
              }
            >
              SET ID
            </button> */}
          </div>
        </div>
      </div>
    </>
  );
}
