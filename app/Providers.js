"use client";

import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "next-themes";
import { ReduxProvider } from "./ReduxProvider";

export const Providers = ({ session, locale, children }) => {
  const localTheme = localStorage.theme;
  console.log(localTheme);
  
  return (
    <ThemeProvider attribute="class" defaultTheme="light" >
      <SessionProvider session={session}>
        <ReduxProvider>{children}</ReduxProvider>
      </SessionProvider>
    </ThemeProvider>
  );
};
