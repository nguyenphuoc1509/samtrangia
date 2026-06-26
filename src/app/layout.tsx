import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["vietnamese"],
  weight: ["900"],
  variable: "--font-be-vietnam",
});

export const metadata: Metadata = {
  title: "Sâm Trà My",
  description:
    "Sản phẩm từ Sâm Ngọc Linh - Trà My Quảng Nam",
  keywords: [
    "sâm ngọc linh",
    "sâm ngọc linh quảng nam",
    "trà sâm ngọc linh",
    "nước sâm ngọc linh",
    "yến sâm",
    "sâm ngọc linh chính hãng",
    "panax vietnamensis",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi" className={beVietnam.variable}
    >
      <body className="min-h-full flex flex-col">{children}
      <Toaster position="bottom-right" />
      </body>
    </html>
  );
}
