import { ForkliftIcon } from "lucide-react";
import Link from "next/link";

export default function LogoLine({
  navigation = true,
}: {
  navigation?: boolean;
}) {
  if (!navigation)
    return (
      <div className="flex items-center gap-2 self-center font-semibold text-xl">
        <div className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-md">
          <ForkliftIcon className="size-5" />
        </div>
        InventorX
      </div>
    );
  return (
    <Link
      href="/"
      className="flex items-center gap-2 self-center font-semibold text-xl"
    >
      <div className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-md">
        <ForkliftIcon className="size-5" />
      </div>
      InventorX
    </Link>
  );
}
