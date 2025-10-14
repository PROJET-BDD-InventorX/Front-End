"use client";

import { useState, useEffect } from "react";
import { LoginForm } from "@/components/login-form";

import { ForkliftIcon, GalleryVerticalEnd } from "lucide-react";
import { IconForklift } from "@tabler/icons-react";

export function LoginGate({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const hasAuthToken = document.cookie.includes("auth_token=");
    setIsAuthenticated(hasAuthToken);
  }, []);

  if (isAuthenticated === null) {
    return null;
  }

  if (isAuthenticated === false) {
    return (
      <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
        <div className="flex w-full max-w-sm flex-col gap-6">
          <a
            href="#"
            className="flex items-center gap-2 self-center font-medium"
          >
            <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
              <IconForklift className="size-4" />
              {/* <ForkliftIcon className="size-4" /> */}
            </div>
            InventorX
          </a>
          <LoginForm />
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
