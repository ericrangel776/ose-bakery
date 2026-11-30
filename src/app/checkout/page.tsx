import type { Metadata } from "next";
import ScreenStub from "@/components/ScreenStub";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return <ScreenStub title="Checkout" source="vg() — steps Cart → Details → Payment → Done" />;
}
