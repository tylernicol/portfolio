import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import Navigation from "@/app/ui/navigation/navigation";
import "./globals.css";

const outfit = Outfit({
  style: ["normal"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tyler Nicol",
  description: "Tyler Nicol",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const menuItems = [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ];
  return (
    <html lang="en">
      <body className={`${outfit.className}`}>
        <Navigation items={menuItems} />
        {children}
      </body>
    </html>
  );
}
