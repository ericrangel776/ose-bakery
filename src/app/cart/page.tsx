import type { Metadata } from "next";
import ScreenStub from "@/components/ScreenStub";

export const metadata: Metadata = { title: "Cart" };

export default function CartPage() {
  return <ScreenStub title="Cart" source="jg() (tax rate xg = 0.0825)" />;
}
