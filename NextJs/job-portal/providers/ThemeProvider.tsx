"use client"

import { ReactNode } from "react";
import { ThemeProvider as OriginalThemeProvider } from "next-themes";

export function ThemeProvider({ children }: { children: ReactNode }) {
  return <OriginalThemeProvider>{children}</OriginalThemeProvider>;
}
