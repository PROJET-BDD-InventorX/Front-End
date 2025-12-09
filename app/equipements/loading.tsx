import { SiteHeader } from "@/components/site-header";
import { Spinner } from "@/components/ui/spinner";

export default function Loading() {
  return (
    <>
      <SiteHeader />
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="dashboard-x-padding flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <Spinner className="self-center mx-auto my-auto size-6" />
          </div>
        </div>
      </div>
    </>
  );
}
