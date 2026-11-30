import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ScreenStub from "@/components/ScreenStub";
import { PRODUCTS } from "@/lib/data";

// Pre-render a page for every product in the catalog at build time.
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/product/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: PRODUCTS.find((p) => p.id === id)?.name ?? "Product" };
}

export default async function ProductPage({ params }: PageProps<"/product/[id]">) {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) notFound();
  return <ScreenStub title={product.name} source="ug() and cg()" notes="Products added in the admin live in the client store, so the ported page should also look them up with useStore().getProduct(id)." />;
}
