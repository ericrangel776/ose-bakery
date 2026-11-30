import type { Metadata } from "next";
import ScreenStub from "@/components/ScreenStub";

export const metadata: Metadata = { title: "Build a Box" };

// The unique feature: drag-and-drop dessert box builder.
export default function BuildPage() {
  return <ScreenStub title="Build a Box" source="pg() → hg() builder, mg() box grid, helpers Wd()/Ti()/Gm() and templates bi" />;
}
