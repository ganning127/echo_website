import { NavBar } from "@/components/NavBar";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { products, type Product } from "@/data/products";

export const metadata: Metadata = {
  title: "ECHO and Friends Shop",
  description: "Welcome to the ECHO and Friends Shop! ",
  keywords: [
    "ECHO mission",
    "early cardiovascular outreach",
    "health education values",
    "donations for nonprofits",
  ],
};

function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/shop/${product.slug}`}
      className="block h-full bg-[#dfeefb] rounded-2xl p-5 transition hover:shadow-lg hover:-translate-y-1 focus-visible:outline focus-visible:outline-2"
    >
      <Image
        src={product.image}
        alt={product.imageAlt}
        width={500}
        height={500}
        className="rounded-2xl w-full h-auto"
      />
      <h2 className="text-2xl mt-4">{product.name}</h2>
      {product.price && (
        <p className="text-lg font-semibold">{product.price}</p>
      )}
      <p className="mt-2">{product.shortDescription}</p>
      <span className="inline-block mt-3 underline">View product</span>
    </Link>
  );
}

export default function shop() {
  const isSingleProduct = products.length === 1;

  const intro = (
    <>
      <h1 className="text-5xl mb-5 md:pt-0 pt-20">ECHO and Friends Shop</h1>
  

      <p className="text-xl">
        We will be filling up this store with lots of uniquely ECHO themed
        goodies. Keep checking back to see what new merchandise we have
        available!
      </p>
<br></br>
      <p className="text-xl"><strong>Have an idea for merchandise you want to see ECHO on?</strong> Let us know
          your thoughts by emailing us at <a className="text-blue-500 hover:underline" href="mailto:info@edecho.org">info@edecho.org</a>.</p>
    </>
  );

  return (
    <div className="bg-[#f0f8ff] min-h-screen">
      <NavBar />

      <Suspense fallback={<div>Loading...</div>}>
        <div className="mx-auto max-w-6xl px-4 lg:pt-36 pt-0 pb-20">
          {isSingleProduct ? (
            // One product: text left, card right (stacks on mobile)
            <div className="grid gap-8 md:grid-cols-2 items-center">
        
              <div>
                {intro}</div>
              <ul>
                <li>
                  <h3 className="text-3xl mb-4">Explore merchandise ↓</h3>
                  <ProductCard product={products[0]} />
                </li>
              </ul>
            </div>
          ) : (
            // Multiple products: text on top, card grid below
            <>
              <div className="mb-5">{intro}</div>
              <ul className="py-8 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((product) => (
                  <li key={product.slug}>
                    <ProductCard product={product} />
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </Suspense>

      <Footer />
    </div>
  );
}