import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/navabar";

export const metadata: Metadata = {
  title: "Next.js Concept Lab",
  description:
    "A small learning project for practicing Next.js App Router, REST, GraphQL, middleware, and error handling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-white antialiased">
        <div className="min-h-screen">
          <Navbar />
          {children}
        </div>
      </body>
    </html>
  );
}