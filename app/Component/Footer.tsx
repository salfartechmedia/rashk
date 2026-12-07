
import Link from "next/link";
import {
//   Instagram,
//   Facebook,
//   Youtube,
  ArrowUpRight,
} from "lucide-react";

const footerLinks = {
  Explore: [
    { name: "New Arrivals", href: "/new-arrivals" },
    { name: "Shop All", href: "/shop" },
    { name: "Collections", href: "/collections" },
    { name: "Our Story", href: "/about" },
  ],
  "Customer Care": [
    { name: "Contact Us", href: "/contact" },
    { name: "Shipping Policy", href: "/shipping" },
    { name: "Returns & Refunds", href: "/returns" },
    { name: "FAQs", href: "/faq" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#252525] text-[#F3EBDD]">

      <div className="mx-auto max-w-[1440px] px-6 md:px-12">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 py-16 md:grid-cols-4">

          {/* Brand */}
          <div className="md:col-span-2">
            <Link
              href="/"
              className="text-4xl font-bold tracking-[0.18em]"
            >
              RASHK.
            </Link>

            <h3 className="mt-5 text-xl text-[#D6CBB8]">
              Wear your identity.
            </h3>

            <p className="mt-3 max-w-sm text-sm leading-7 text-[#B8B1A5]">
              Contemporary menswear designed for those
              who believe style is a statement.
            </p>
          </div>

          {/* Navigation Links */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="mb-6 text-xs font-semibold tracking-[0.18em]">
                {heading.toUpperCase()}
              </h4>

              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#B8B1A5] transition-colors hover:text-white"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social Section */}
        <div className="flex flex-col justify-between gap-6 border-t border-white/10 py-8 md:flex-row md:items-center">

          <div>
            <h4 className="text-xs font-semibold tracking-[0.18em]">
              STAY CONNECTED
            </h4>
            <p className="mt-2 text-sm text-[#B8B1A5]">
              Follow our journey and discover our latest collections.
            </p>
          </div>

          <div className="flex gap-6">
            {/* <Link href="https://instagram.com" aria-label="Instagram">
              <Instagram size={20} />
            </Link>
            <Link href="https://facebook.com" aria-label="Facebook">
              <Facebook size={20} />
            </Link>
            <Link href="https://youtube.com" aria-label="YouTube">
              <Youtube size={20} />
            </Link> */}
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/10 py-6 text-xs text-[#B8B1A5] md:flex-row md:items-center">
{/* 
          <p>
            © {new Date().getFullYear()} RASHK. All rights reserved.
          </p> */}

          <div className="flex flex-wrap gap-6">
            <Link href="/privacy-policy">
              Privacy Policy
            </Link>
            <Link href="/terms">
              Terms & Conditions
            </Link>
          </div>

          <Link
            href="#"
            className="flex items-center gap-1"
          >
            Back to top <ArrowUpRight size={14} />
          </Link>

        </div>
      </div>
    </footer>
  );
}
