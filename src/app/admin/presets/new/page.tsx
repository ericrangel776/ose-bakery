import type { Metadata } from "next";
import PresetEditorPage from "@/components/admin/PresetEditor";

export const metadata: Metadata = { title: "Add box preset" };

export default function NewPresetPage() {
  return <PresetEditorPage />;
}
