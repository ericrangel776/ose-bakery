import type { Metadata } from "next";
import ScreenStub from "@/components/ScreenStub";

export const metadata: Metadata = { title: "Shop" };

// Reads ?type=cookies|cakes|kits|supplies. When porting, read it with
// useSearchParams() in a client component wrapped in <Suspense>.
export default function ShopPage() {
  return <ScreenStub title="Shop" source="ag()" />;
}
