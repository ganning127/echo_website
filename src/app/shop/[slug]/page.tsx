import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ZeffyShopForm from "@/components/Donate/ZeffyShopForm";
import { getProduct, products } from "@/data/products";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: `${product.name} | ECHO Merchandise`,
    description: product.shortDescription,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <div className="bg-[#f0f8ff] min-h-screen">
      <NavBar />

      <div className="mx-auto max-w-6xl px-4 lg:pt-36 pt-0">
        <Link href="/merch" className="underline">
          ← Back to all merchandise
        </Link>
        <h1 className="text-5xl mt-4">{product.name}</h1>
        {product.price && <p className="text-2xl mt-2">{product.price}</p>}
        <p className="text-xl mt-4">{product.description}</p>
      </div>

      <div className="grid grid-cols-2 mx-auto max-w-6xl">
        <div className="mx-auto col-span-2 sm:col-span-1 py-[32px] px-[16px]">
          <div className="bg-[#dfeefb] rounded-2xl p-5">
            <Image
              src={product.image}
              alt={product.imageAlt}
              width={500}
              height={500}
              className="rounded-2xl"
              priority
            />
          </div>
        </div>
        <div className="col-span-2 sm:col-span-1">
          <ZeffyShopForm src={product.zeffyUrl} />
        </div>
      </div>

      <Footer />
    </div>
  );
}