
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-[#F3EBDD] text-[#292722]">

      <div className="mx-auto max-w-[1440px] px-5 pt-8 md:px-12 md:pt-12">

        {/* Top Label */}
        <div className="flex items-center justify-between border-b border-[#292722]/15 pb-4">
          <span className="text-[10px] tracking-[0.25em] text-[#8B7355]">
            COLLECTION Nº 001
          </span>

          <span className="hidden text-[10px] tracking-[0.2em] text-[#8B7355] sm:block">
            CONTEMPORARY MENSWEAR
          </span>
        </div>

        {/* Main Content */}
        <div className="grid items-center gap-10 py-10 md:grid-cols-[0.85fr_1.15fr] md:gap-14 md:py-16">

          {/* Left Content */}
          <div className="relative z-10">

            <p className="mb-6 text-xs tracking-[0.25em] text-[#8B7355]">
              THE ART OF EVERYDAY
            </p>

            <h1 className="font-serif text-6xl font-normal leading-[1.05] tracking-tight sm:text-7xl lg:text-[92px]">
              Dress
              <br />
              Beyond
              <br />
              <span className="italic text-[#9A8567]">
                Ordinary.
              </span>
            </h1>

            <p className="mt-7 max-w-sm text-sm leading-7 text-[#625B50]">
              A new perspective on everyday essentials.
              Discover thoughtfully designed menswear
              that speaks through simplicity.
            </p>

            {/* CTA Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-5">

              <Link
                href="/shop"
                className="group flex items-center gap-5 bg-[#292722] px-7 py-4 text-xs tracking-[0.15em] text-[#F3EBDD] transition-all hover:bg-[#514A3F]"
              >
                SHOP NOW

                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href="/collections"
                className="border-b border-[#292722]/40 pb-2 text-xs tracking-widest hover:border-[#292722]"
              >
                EXPLORE MORE
              </Link>

            </div>

            {/* Bottom Detail */}
            <div className="mt-16 hidden border-t border-[#292722]/15 pt-5 md:block">
              <p className="text-[10px] tracking-[0.2em] text-[#8B7355]">
                RASHK® — EST. 2026
              </p>
            </div>

          </div>

          {/* Right Fashion Image */}
          <div className="relative">

            <div className="relative aspect-[4/5] overflow-hidden bg-[#E5DCCB]">

              <Image
                src="https://images.unsplash.com/photo-1617137968427-85924c800a22?w=1200&q=85"
                alt="RASHK premium menswear fashion campaign"
                fill
                priority
                unoptimized
                sizes="(max-width: 768px) 100vw, 55vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />

            </div>

            {/* Floating Label */}
            <div className="absolute -bottom-5 -left-3 bg-[#E9DFCD] px-5 py-4 sm:-left-6">

              <p className="text-[9px] tracking-[0.2em] text-[#8B7355]">
                NEW SEASON
              </p>

              <p className="mt-1 font-serif text-lg italic text-[#292722]">
                The Essentials
              </p>

            </div>

            {/* Side Label */}
            <p className="absolute right-[-18px] top-5 hidden text-[9px] tracking-[0.25em] text-[#8B7355] [writing-mode:vertical-rl] sm:block">
              DESIGNED FOR YOUR EVERYDAY
            </p>

          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex items-center justify-between border-t border-[#292722]/15 py-5">

          <span className="text-[9px] tracking-[0.2em] text-[#8B7355]">
            RASHK® — CONTEMPORARY MENSWEAR
          </span>

          <span className="text-[9px] tracking-[0.2em] text-[#8B7355]">
            01 / 03
          </span>

        </div>

      </div>
    </section>
  );
}
