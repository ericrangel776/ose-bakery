import type { Metadata } from "next";
import ScreenStub from "@/components/ScreenStub";

export const metadata: Metadata = { title: "Account" };

export default function AccountPage() {
  return <ScreenStub title="Your account" source="Ng()" />;
}
