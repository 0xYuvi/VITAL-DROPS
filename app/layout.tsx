import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ToastProvider } from "@/contexts/toast-context";
import { Toaster } from "@/components/ui/toaster";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Vital Drops - Blood Donation Platform",
  description:
    "A decentralized platform connecting blood donors, recipients, and hospitals",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <TooltipProvider>
          <ToastProvider>
            <ThemeProvider attribute="class" defaultTheme="light">
              <Navbar />
              <main>{children}</main>
              <Toaster />
              <Footer />
            </ThemeProvider>
          </ToastProvider>
        </TooltipProvider>
      </body>
    </html>
  );
}

import "./globals.css";
