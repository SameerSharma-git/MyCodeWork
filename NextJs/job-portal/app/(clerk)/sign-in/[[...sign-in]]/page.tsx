"use client"

import { SignIn } from '@clerk/nextjs'
import { useIsDarkMode } from "@/hooks/useIsDarkMode";
import { dark } from '@clerk/themes';

export default function Page() {
  const isDarkMode = useIsDarkMode();
  return <div className='w-full h-screen flex items-center justify-center'><SignIn appearance={{ baseTheme: isDarkMode ? dark : undefined }} /></div>
}