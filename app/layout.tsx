import type { Metadata } from "next";
import { Figtree, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "./lib/cn";
import Navbar from "./components/shared/Navbar";
import Footer from "./components/shared/Footer";
import { getLocations } from "./lib/api/locations";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Car Rental Service",
  description: "Convenient and reliable car rental service for all your travel needs.",
  icons: {
    icon: "/logo.svg",
    shortcut: "/logo.svg",
    apple: "/logo.svg",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locations = await getLocations().catch(() => []);

  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", figtree.variable, "font-sans", inter.variable)}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
           <Navbar />
        {children}
           <Footer locations={locations} />
      </body>
    </html>
  );
}
