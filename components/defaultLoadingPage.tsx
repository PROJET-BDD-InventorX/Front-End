import { SiteHeader } from "@/components/site-header";
import { Spinner } from "@/components/ui/spinner";

export default function DefaultLoadingPage() {
  return (
    <>
      <SiteHeader />
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="dashboard-x-padding flex flex-col gap-4 py-4 md:gap-6 md:py-6 items-center justify-center h-full">
            <Spinner className="self-center mx-auto size-8" />
          </div>
        </div>
      </div>
    </>
  );
}
