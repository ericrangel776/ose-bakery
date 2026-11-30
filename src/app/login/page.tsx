import type { Metadata } from "next";
import ScreenStub from "@/components/ScreenStub";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return <ScreenStub title="Sign in / Register" source="kg()" />;
}
