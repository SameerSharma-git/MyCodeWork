"use client"

import { ThemeProvider as NextThemesProvider } from "next-themes"
import { Toaster } from "../ui/sonner"

export function ThemeProvider({
    children,
    ...props
}) {
    return <NextThemesProvider {...props}>
        {children}
        <Toaster />
    </NextThemesProvider>
}