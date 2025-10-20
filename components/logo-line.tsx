// import { IconForklift } from "@tabler/icons-react";
import { ForkliftIcon } from "lucide-react";
import Link from "next/link";

export default function LogoLine() {
  return (
    <Link href="/" className="flex items-center gap-2 self-center font-medium">
      <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
        {/* <IconForklift className="size-4" /> */}
        <ForkliftIcon className="size-4" />
      </div>
      InventorX
    </Link>
  );
}
