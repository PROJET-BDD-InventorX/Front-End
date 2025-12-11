"use client";

import { MoveLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "./ui/button";

export default function BackButton() {
  const router = useRouter();

  return (
    <div>
      <Button variant={"ghost"} size={"sm"} onClick={() => router.back()}>
        <MoveLeft /> Retour
      </Button>
    </div>
  );
}
