import Image from "next/image";
import Hero from "./Component/Hero";
import ProductListHome from "./Component/ProductListHome";

export default function Home() {
  return (
    // <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
    <div>

     <Hero/>
     <ProductListHome/>
    </div>
    // </div>
  );
}
