"use client";

import { ThemeProvider } from "next-themes";
import { SessionProvider } from "next-auth/react";
import { ReduxProvider } from "./ReduxProvider";

export const Providers = ({ session, locale, children }) => {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <SessionProvider session={session}>
        <ReduxProvider>{children}</ReduxProvider>
      </SessionProvider>
    </ThemeProvider>
  );
};
