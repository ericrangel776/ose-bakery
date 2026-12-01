import type { Metadata } from "next";
import ProductEditorPage from "@/components/admin/ProductEditor";
import { PRODUCTS } from "@/lib/data";

export const metadata: Metadata = { title: "Edit product" };

// Pre-render the catalog's products; admin-created ids still render and are
// looked up in the client store by the editor.
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export default async function EditProductPage({ params }: PageProps<"/admin/products/[id]">) {
  const { id } = await params;
  return <ProductEditorPage id={id} />;
}
