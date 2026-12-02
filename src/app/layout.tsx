import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import type { Viewport } from "next";

import StoreProvider from "@/components/providers/StoreProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { ModalProvider } from "@/components/providers/ModalProvider";

import "./globals.css";
import DialogProvider from "@/components/providers/DialogProvider";
import { montserrat } from "./fonts";

export const inter = Inter({ subsets: ["latin"], display: "swap" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false, // This is the key property
};

export const metadata: Metadata = {
  title: {
    default: "Dashboard | Rezide",
    template: "%s | Rezide",
  },
  description: "",
  icons: [
    {
      rel: "icon",
      type: "image/png",
      // media: "(prefers-color-scheme: light)",
      url: "/favicon.png",
      href: "/favicon.png",
      origin: "image",
    },
    // {
    //   rel: "icon",
    //   type: "image/png",
    //   media: "(prefers-color-scheme: dark)",
    //   url: "/favicon.png",
    //   href: "/favicon.png",
    //   origin: "image",
    // },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${montserrat.variable} overflow-y-auto overflow-x-hidden`}
      >
        <StoreProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
          >
            <DialogProvider>{children}</DialogProvider>
            <ModalProvider />
          </ThemeProvider>
        </StoreProvider>
        <Toaster duration={1000} closeButton />
      </body>
    </html>
  );
}
