"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { productFamilies } from "@/lib/product-families";
import { navLinks, siteConfig } from "@/lib/site";

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const productsButtonRef = useRef<HTMLButtonElement>(null);

  // Close both menus whenever the route changes (link click, back/forward).
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setIsOpen(false);
    setIsProductsOpen(false);
  }

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);
  const desktopNavItemClass =
    "relative inline-flex items-center px-4 py-3 text-[1rem] font-medium leading-none tracking-normal transition";

  const productNavLinks = productFamilies.map((family) => ({
    href: `/products/${family.slug}`,
    label: family.eyebrow,
  }));

  const isNavItemActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isProductsActive = isNavItemActive("/products");

  return (
    <header className="sticky top-0 z-50">
      <div className="container-site py-3">
        <div className="border border-hairline/80 bg-white/88 px-4 py-3 backdrop-blur-xl md:px-5 lg:px-6">
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="flex min-w-0 items-center gap-2.5 shrink-0 sm:gap-3">
              <Image
                src="/images/logo.png"
                alt="Stallion Auto Parts Logo"
                width={288}
                height={96}
                className="h-10 w-auto shrink-0 object-contain sm:h-11 lg:h-[64px]"
              />
              <span className="line-clamp-2 text-lg font-semibold leading-tight tracking-tight text-ink sm:text-xl lg:text-[1.55rem]">
                {siteConfig.name}
              </span>
            </Link>

            <nav className="hidden items-center gap-1 bg-bone/80 p-1.5 lg:flex">
              {navLinks.map((item) =>
                item.href === "/products" ? (
                  <div
                    key={item.href}
                    className="group relative"
                    onMouseEnter={() => setIsProductsOpen(true)}
                    onMouseLeave={() => setIsProductsOpen(false)}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                        setIsProductsOpen(false);
                      }
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Escape" && isProductsOpen) {
                        setIsProductsOpen(false);
                        productsButtonRef.current?.focus();
                      }
                    }}
                  >
                    <button
                      ref={productsButtonRef}
                      type="button"
                      onClick={() => setIsProductsOpen((open) => !open)}
                      className={`${desktopNavItemClass} gap-2 ${isProductsActive ? "border border-hairline bg-white text-steel" : "text-graphite hover:bg-white hover:text-steel" }`}
                      aria-expanded={isProductsOpen}
                      aria-controls="products-menu"
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-4 w-4 transition ${isProductsOpen ? "rotate-180" : ""}`}
                      />
                    </button>

                    <div
                      id="products-menu"
                      className={`absolute left-1/2 top-full z-50 mt-3 w-[320px] -translate-x-1/2 border border-hairline/90 bg-white/96 p-3 backdrop-blur-xl transition-all duration-200 ${isProductsOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0" }`}
                    >
                      <Link
                        href="/products"
                        className={`block px-4 py-3 text-sm transition ${isProductsActive ? "border border-hairline bg-paper font-semibold text-steel" : "font-medium text-graphite hover:bg-paper hover:text-steel" }`}
                      >
                        All Product Families
                      </Link>

                      <div className="mt-2 grid gap-1 border-t border-hairline pt-3">
                        {productNavLinks.map((productLink) => (
                          <Link
                            key={productLink.href}
                            href={productLink.href}
                            className={`px-4 py-3 text-sm transition ${pathname === productLink.href ? "border border-hairline bg-paper font-semibold text-steel" : "font-medium text-graphite hover:bg-paper hover:text-steel" }`}
                          >
                            {productLink.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`group ${desktopNavItemClass}     ${isNavItemActive(item.href) ? "border border-hairline bg-white text-steel" : "text-graphite hover:bg-white hover:text-steel" }`}
                  >
                    {item.label}
                  </Link>
                ),
              )}
            </nav>

            <div className="hidden lg:block">
              <Link
                href="/contact"
                className="btn-press bg-steel px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-steel-deep xl:px-7 xl:text-base"
              >
                Request a Quote
              </Link>
            </div>

            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setIsOpen((open) => !open)}
              className={`inline-flex h-11 w-11 items-center justify-center border text-ink transition duration-300 hover:bg-paper lg:hidden ${isOpen ? "border-ink bg-steel text-white hover:bg-steel-deep" : "border-hairline bg-white/90" }`}
            >
              {isOpen ? (
                <X className="h-5 w-5 transition-transform duration-300 ease-out" strokeWidth={2} />
              ) : (
                <Menu
                  className="h-5 w-5 transition-transform duration-300 ease-out"
                  strokeWidth={2}
                />
              )}
            </button>
          </div>

          <div
            className={`grid transition-all duration-300 ease-out lg:hidden ${isOpen ? "mt-4 grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-0" }`}
          >
            <div className="overflow-hidden" inert={!isOpen} id="mobile-menu">
              <div
                className={`border border-hairline/80 bg-white/96 p-4 backdrop-blur-xl transition-all duration-300 ease-out ${isOpen ? "translate-y-0 scale-100" : "-translate-y-2 scale-[0.98] pointer-events-none" }`}
              >
                <nav className="grid gap-2">
                  {navLinks.map((item) =>
                    item.href === "/products" ? (
                      <div
                        key={item.href}
                        className="border border-hairline bg-paper p-2"
                      >
                        <Link
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className={`block px-4 py-3 text-sm transition sm:text-base ${isProductsActive ? "bg-white font-semibold text-ink" : "font-semibold text-ink hover:bg-white" }`}
                        >
                          {item.label}
                        </Link>

                        <div className="grid gap-1 pt-1">
                          {productNavLinks.map((productLink) => (
                            <Link
                              key={productLink.href}
                              href={productLink.href}
                              onClick={() => setIsOpen(false)}
                              className={`px-4 py-3 text-xs transition hover:bg-white hover:text-steel sm:text-sm ${pathname === productLink.href ? "bg-white font-semibold text-steel" : "font-medium text-graphite" }`}
                            >
                              {productLink.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={`px-4 py-3 text-sm transition sm:text-base ${isNavItemActive(item.href) ? "bg-paper font-semibold text-steel" : "font-medium text-steel-deep hover:bg-paper" }`}
                      >
                        {item.label}
                      </Link>
                    ),
                  )}
                </nav>

                <div className="mt-4 border-t border-hairline pt-4">
                  <Link
                    href="/contact"
                    onClick={() => setIsOpen(false)}
                    className="block bg-steel px-5 py-3 text-center text-base font-semibold text-white transition hover:bg-steel-deep"
                  >
                    Request a Quote
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
