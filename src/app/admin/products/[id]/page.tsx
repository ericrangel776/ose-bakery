import type { Metadata } from "next";
import ScreenStub from "@/components/ScreenStub";
import { PRODUCTS } from "@/lib/data";

export const metadata: Metadata = { title: "Edit product" };

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export default async function EditProductPage({ params }: PageProps<"/admin/products/[id]">) {
  const { id } = await params;
  return <ScreenStub title={`Edit product: ${id}`} source="cu() → Tg() product form (same form as Add)" />;
}
