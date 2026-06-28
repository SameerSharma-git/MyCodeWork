"use client";

import { ClerkProvider as OriginalClerkProvider } from "@clerk/nextjs";
import { ReactNode, Suspense, useEffect, useState } from "react";
import { dark, shadcn } from "@clerk/themes";
import { useTheme } from "next-themes";

export function ClerkProvider({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <Suspense>
      <OriginalClerkProvider
        appearance={{
          baseTheme: resolvedTheme === "dark" ? [dark, shadcn] : [shadcn],
        }}
      >
        {children}
      </OriginalClerkProvider>
    </Suspense>
  );
}
