import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import { DemoProvider } from "@/context/DemoContext";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Clock-It | South Africa's Investor-Grade Rewards Platform",
  description: "Experience the absolute pinnacle of high-fidelity microtasking, custom South African rewards, and instant voucher redemptions.",
  keywords: ["Clock-It", "GPT Rewards", "South Africa", "Hollywoodbets vouchers", "Betway vouchers", "Easybet", "Paid Surveys"],
  authors: [{ name: "Silicon Valley Design Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-navy selection:bg-sky-blue selection:text-navy">
        <DemoProvider>
          {children}
        </DemoProvider>
      </body>
    </html>
  );
}
