import type { Metadata } from "next";
import ScreenStub from "@/components/ScreenStub";

export const metadata: Metadata = { title: "Add product" };

export default function NewProductPage() {
  return <ScreenStub title="Add product" source="cu() → Tg() product form" />;
}
