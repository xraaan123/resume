import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Local files (same ones the PDF uses): next/font/google failed the Turbopack build
const sourceSerif = localFont({
  variable: "--font-source-serif-4",
  src: [
    { path: "../public/fonts/SourceSerif4-Regular.woff", weight: "400" },
    { path: "../public/fonts/SourceSerif4-SemiBold.woff", weight: "600" },
  ],
});

const inter = localFont({
  variable: "--font-inter",
  src: [
    { path: "../public/fonts/Inter-Regular.woff", weight: "400" },
    { path: "../public/fonts/Inter-SemiBold.woff", weight: "600" },
    { path: "../public/fonts/Inter-Bold.woff", weight: "700" },
  ],
});

export const metadata: Metadata = {
  title: "Waroon Katewongsa — Full Stack Developer",
  description:
    "Full stack developer with experience building modern, reliable web applications — resume, experience, and projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sourceSerif.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink font-sans">
        {children}
      </body>
    </html>
  );
}
