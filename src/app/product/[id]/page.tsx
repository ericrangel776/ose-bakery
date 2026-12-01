import type { Metadata } from "next";
import ProductView from "@/components/product/ProductView";
import { PRODUCTS } from "@/lib/data";

// Pre-render a page for every product in the catalog at build time.
// Other ids (products created in the admin, which only exist in the
// browser's localStorage) still render; ProductView looks them up client-side.
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/product/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: PRODUCTS.find((p) => p.id === id)?.name ?? "Product" };
}

export default async function ProductPage({ params }: PageProps<"/product/[id]">) {
  const { id } = await params;
  return <ProductView id={id} />;
}
