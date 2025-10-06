import type { Metadata } from "next";
import { Rubik, Work_Sans } from "next/font/google";
import "./globals.css";
import NextAuthSessionProvider from "./session-provider";

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CopyMate AI",
  description: "Partner Kreatif UMKM Digital.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="dicoding:email" content="nevosangkane446@gmail.com"></meta>
        <link
          rel="icon"
          href="/logo-el.svg"
          sizes="any"
          type="image/svg+xml"
        ></link>
      </head>
      <body
        className={`${rubik.variable} ${workSans.variable} antialiased max-w-[860px] m-auto mt-10`}
      >
        <NextAuthSessionProvider>{children}</NextAuthSessionProvider>
      </body>
    </html>
  );
}
