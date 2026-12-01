"use client";

import { DEFAULT_ZEFFY_URL } from "@/data/products";

export default function ZeffyShopForm({
  src = DEFAULT_ZEFFY_URL,
}: {
  src?: string;
}) {
  return (
    <div className="relative h-[550px] w-full overflow-y-scroll custom-scrollbar text-dark">
      <iframe
        title="Shop form powered by Zeffy"
        src={src}
        allow="payment-request"
        data-cookiecategory="necessary"
        className="absolute inset-0 w-full h-full border-0"
      />
    </div>
  );
}