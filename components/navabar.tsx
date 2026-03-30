"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/countries", label: "Countries" },
  { href: "/isr-demo", label: "ISR Demo" },
  { href: "/csr-demo", label: "CSR Demo" },
  { href: "/ssg-demo", label: "SSG Demo" },
  { href: "/protected", label: "Protected" },
  { href: "/debug-demo", label: "Debug Demo" },
]
export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="border-b border-slate-800 bg-slate-900/80">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <div>
          <p className="text-sm font-semibold tracking-wide text-cyan-400">
            Next.js Concept Lab
          </p>
          <p className="text-xs text-slate-400">
            App Router learning project
          </p>
        </div>

        <nav className="flex items-center gap-3">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-xs transition ${
                  isActive
                    ? "bg-cyan-500 text-slate-950"
                    : "bg-slate-800 text-slate-200 hover:bg-slate-700"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}