
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Essential Oversized Tee",
    category: "T-SHIRTS",
    price: 999,
    color: "BLACK",
    badge: "BESTSELLER",
    slug: "essential-oversized-tee",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
  },
  {
    id: 2,
    name: "Classic Essential Tee",
    category: "T-SHIRTS",
    price: 899,
    color: "IVORY",
    badge: "NEW",
    slug: "classic-essential-tee",
    image:
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=800",
  },
  {
    id: 3,
    name: "Relaxed Fit Shirt",
    category: "SHIRTS",
    price: 1499,
    color: "SAND",
    badge: "",
    slug: "relaxed-fit-shirt",
    image:
      "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800",
  },
  {
    id: 4,
    name: "Everyday Sweatshirt",
    category: "SWEATSHIRTS",
    price: 1699,
    color: "CHARCOAL",
    badge: "",
    slug: "everyday-sweatshirt",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800",
  },
];

export default function ProductListHome() {
  return (
    <section className="bg-[#F3EBDD] py-20 md:py-28">

      <div className="mx-auto max-w-[1440px] px-5 md:px-12">

        {/* Heading */}
        <div className="mb-10 flex items-end justify-between md:mb-14">
          <div>
            <p className="mb-3 text-[10px] tracking-[0.3em] text-[#8B7355]">
              CURATED FOR YOU
            </p>

            <h2 className="font-serif text-4xl text-[#292722] md:text-6xl">
              New Arrivals<span className="italic">.</span>
            </h2>

            <p className="mt-3 text-sm text-[#746B5D]">
              Discover the latest additions to RASHK.
            </p>
          </div>

          <Link
            href="/shop"
            className="hidden items-center gap-2 border-b border-[#292722]/40 pb-2 text-xs tracking-widest md:flex"
          >
            VIEW ALL <ArrowUpRight size={15} />
          </Link>
        </div>

        {/* Products */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-7 lg:grid-cols-4">

          {products.map((product) => (
            <Link
              href={`/product/${product.slug}`}
              key={product.id}
              className="group block"
            >
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden bg-[#E9E1D3]">

                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {product.badge && (
                  <span className="absolute left-3 top-3 bg-[#F3EBDD] px-3 py-2 text-[9px] tracking-widest text-[#292722]">
                    {product.badge}
                  </span>
                )}

                <div className="absolute bottom-3 left-3 right-3 translate-y-3 bg-[#F3EBDD]/95 py-3 text-center text-[10px] tracking-[0.18em] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  VIEW PRODUCT
                </div>
              </div>

              {/* Details */}
              <div className="pt-4">
                <p className="text-[9px] tracking-[0.2em] text-[#8B7355]">
                  {product.category}
                </p>

                <h3 className="mt-2 text-sm font-medium text-[#292722] md:text-base">
                  {product.name}
                </h3>

                <div className="mt-2 flex items-center justify-between">
                  <span className="text-sm text-[#292722]">
                    ₹{product.price.toLocaleString("en-IN")}
                  </span>

                  <span className="text-[10px] tracking-wider text-[#8B7355]">
                    {product.color}
                  </span>
                </div>
              </div>
            </Link>
          ))}

        </div>

        {/* Mobile View All */}
        <div className="mt-12 flex justify-center md:hidden">
          <Link
            href="/shop"
            className="flex items-center gap-3 border border-[#292722]/30 px-8 py-4 text-xs tracking-widest"
          >
            VIEW ALL PRODUCTS
            <ArrowUpRight size={16} />
          </Link>
        </div>

      </div>
    </section>
  );
}
