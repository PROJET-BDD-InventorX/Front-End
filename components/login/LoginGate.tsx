"use client";

import { use, useEffect, useState } from "react";
import { LoginForm } from "@/components/login-form";

import LogoLine from "../logo-line";
import { JwtPayload } from "jsonwebtoken";

export function LoginGate({
  children,
  user,
}: {
  children: React.ReactNode;
  user: JwtPayload | string | null;
}) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(
    !!user
  );

  const toggleAuth = () => {
    setIsAuthenticated((prev) => !prev);
  };

  if (isAuthenticated === null) {
    return null;
  }

  if (!isAuthenticated) {
    return (
      <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
        <div className="flex w-full max-w-sm flex-col gap-6">
          <LogoLine />
          <LoginForm toggleAuth={toggleAuth} />
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
