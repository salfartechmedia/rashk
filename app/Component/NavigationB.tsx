
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Menu,
  X,
  Search,
  UserRound,
  ShoppingBag,
} from "lucide-react";

const categories = [
  {
    title: "CLOTHING",
    items: [
      { name: "T-Shirts", href: "/category/t-shirts" },
      { name: "Oversized T-Shirts", href: "/category/oversized-t-shirts" },
      { name: "Shirts", href: "/category/shirts" },
      { name: "Hoodies", href: "/category/hoodies" },
      { name: "Sweatshirts", href: "/category/sweatshirts" },
    ],
  },
  {
    title: "SHOP BY",
    items: [
      { name: "New Arrivals", href: "/new-arrivals" },
      { name: "Best Sellers", href: "/best-sellers" },
      { name: "Essentials", href: "/collections/essentials" },
      { name: "All Products", href: "/shop" },
    ],
  },
];

export default function Navbar() {
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#F3EBDD] text-[#252525]">

      <nav className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-6 md:px-12">

        {/* Mobile Menu */}
        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        {/* Logo */}
        <Link href="/" className="text-3xl font-bold tracking-[0.18em]">
          RASHK.
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 md:flex">

          <Link href="/new-arrivals" className="nav-link">
            NEW ARRIVALS
          </Link>

          {/* Shop Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setShopOpen(true)}
            onMouseLeave={() => setShopOpen(false)}
          >
            <button
              onClick={() => setShopOpen(!shopOpen)}
              aria-expanded={shopOpen}
              className="flex items-center gap-1 text-xs font-medium tracking-wider hover:text-[#8B7355]"
            >
              SHOP
              <ChevronDown
                size={15}
                className={`transition-transform ${
                  shopOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {shopOpen && (
              <div className="absolute left-1/2 top-full w-[620px] -translate-x-1/2 pt-5">
                <div className="grid grid-cols-3 gap-8 border border-black/10 bg-[#F3EBDD] p-8 shadow-xl">

                  {categories.map((category) => (
                    <div key={category.title}>
                      <h3 className="mb-5 text-xs font-bold tracking-widest">
                        {category.title}
                      </h3>

                      <div className="flex flex-col gap-4">
                        {category.items.map((item) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setShopOpen(false)}
                            className="text-sm text-[#625B50] hover:text-black"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}

                  <div className="flex flex-col justify-center border-l border-black/10 pl-5">
                    <p className="text-xs font-bold tracking-widest">
                      RASHK COLLECTION
                    </p>
                    <p className="mt-3 text-sm text-[#625B50]">
                      Discover our latest styles.
                    </p>
                    <Link
                      href="/shop"
                      className="mt-5 text-xs font-semibold underline underline-offset-4"
                    >
                      EXPLORE ALL
                    </Link>
                  </div>

                </div>
              </div>
            )}
          </div>

          <Link href="/collections" className="nav-link">
            COLLECTIONS
          </Link>

          <Link href="/about" className="nav-link">
            ABOUT
          </Link>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4 md:gap-6">
          <Link href="/search" aria-label="Search">
            <Search size={20} strokeWidth={1.5} />
          </Link>
          <Link href="/account" aria-label="Account" className="hidden sm:block">
            <UserRound size={20} strokeWidth={1.5} />
          </Link>
          <Link href="/cart" aria-label="Shopping bag">
            <ShoppingBag size={20} strokeWidth={1.5} />
          </Link>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t border-black/10 px-6 py-6 md:hidden">
          <div className="flex flex-col gap-6">

            <Link href="/new-arrivals">NEW ARRIVALS</Link>

            <button
              onClick={() => setShopOpen(!shopOpen)}
              className="flex items-center justify-between"
            >
              SHOP
              <ChevronDown
                size={17}
                className={shopOpen ? "rotate-180" : ""}
              />
            </button>

            {shopOpen && (
              <div className="flex flex-col gap-5 border-l border-black/20 pl-4">
                {categories.map((category) => (
                  <div key={category.title} className="flex flex-col gap-3">
                    <p className="text-xs font-bold tracking-widest">
                      {category.title}
                    </p>
                    {category.items.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => {
                          setMobileOpen(false);
                          setShopOpen(false);
                        }}
                        className="text-sm text-[#625B50]"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            )}

            <Link href="/collections">COLLECTIONS</Link>
            <Link href="/about">ABOUT</Link>
          </div>
        </div>
      )}
    </header>
  );
}
