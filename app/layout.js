import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { Providers } from "./Providers";
import { getSession } from "./api/auth/auth";
import { classNames } from "@/utils/utils";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Rezervacie Online / BETA",
  description: "Beta version of Rezervacie Online",
};

export default async function RootLayout({ children }) {
  const session = await getSession();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      style={{ colorScheme: "light" }}
      className={classNames(geistSans.variable, "light")}
    >
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers session={session}>{children}</Providers>
      </body>
    </html>
  );
}
