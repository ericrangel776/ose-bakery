import type { Metadata } from "next";
import ScreenStub from "@/components/ScreenStub";

export const metadata: Metadata = { title: "Photo credits" };

export default function CreditsPage() {
  return <ScreenStub title="Photo credits" source="yg() with the credits list Xd" />;
}
