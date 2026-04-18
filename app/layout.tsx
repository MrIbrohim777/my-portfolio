// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Ibrohimhalilulloh Shavkatbekov | Mechanical Engineer & Physics Enthusiast",
  description: "Portfolio of an IB student, Physics Olympiadist, and aspiring Mechanical Engineer showcasing aerospace, robotics, and sustainability projects.",
  keywords: ["Mechanical Engineering", "Physics Olympiad", "IB Student", "Portfolio", "Arduino", "CAD", "Aerospace"],
  authors: [{ name: "Ibrohimhalilulloh Shavkatbekov" }],
  openGraph: {
    title: "Ibrohimhalilulloh Shavkatbekov | Engineering Portfolio",
    description: "Aspiring Mechanical Engineer & Physics Enthusiast.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans bg-[#050505] text-gray-200 antialiased selection:bg-blue-500/30 selection:text-blue-200`}>
        {children}
      </body>
    </html>
  );
}