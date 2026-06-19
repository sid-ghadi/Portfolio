import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Siddhesh Ghadi | Robotic Engineer · VLSI Designer · UAV Systems",
  description: "Portfolio of Siddhesh Ghadi - Electronics Engineering student specializing in VLSI Design, Robotics, UAV Systems, FPGA/VHDL architecture, and embedded systems.",
  keywords: ["Siddhesh Ghadi", "Robotics", "VLSI Design", "UAV Systems", "Embedded Systems", "FPGA", "VHDL", "PCB Design"],
  authors: [{ name: "Siddhesh Ghadi" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} dark scroll-smooth`}
    >
      <body className="bg-[#0a0a0a] text-gray-200 antialiased selection:bg-green-400/20 selection:text-green-400 overflow-x-hidden min-h-screen">
        {children}
      </body>
    </html>
  );
}

