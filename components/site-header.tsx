"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, siteConfig } from "@/lib/site";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={`${siteConfig.name}, home`}>
      <Image src={siteConfig.logoPath} alt="" width={28} height={34} className="h-[34px] w-auto" priority />
      <span className="text-[1.0625rem] font-bold leading-none text-ink">{siteConfig.name}</span>
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-white">
      <div className="container-site flex h-16 items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`block px-3 py-2 text-[0.9375rem] transition-colors ${
                    isActive(link.href) ? "text-steel shadow-[inset_0_-2px_0_var(--color-steel)]" : "text-ink hover:text-steel"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/contact" className="btn-primary hidden min-h-10 py-2 sm:inline-flex">
            Send an RFQ
          </Link>
          <button
            type="button"
            className="inline-flex h-10 items-center gap-2 border border-hairline px-3 text-[0.9375rem] lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="font-mono text-[0.8125rem] uppercase">{open ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-hairline bg-white lg:hidden">
          <ul className="container-site py-2">
            {navLinks.map((link) => (
              <li key={link.href} className="border-b border-hairline last:border-b-0">
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`block py-3.5 text-lg ${isActive(link.href) ? "text-steel" : "text-ink"}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="py-4 sm:hidden">
              <Link href="/contact" className="btn-primary w-full">
                Send an RFQ
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
