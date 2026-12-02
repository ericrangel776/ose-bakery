import type { Metadata } from "next";
import PresetEditorPage from "@/components/admin/PresetEditor";
import { DEFAULT_TEMPLATES } from "@/lib/presets";

export const metadata: Metadata = { title: "Edit box preset" };

// Pre-render the starting presets; admin-created ids still render and are
// looked up in the client store by the editor.
export function generateStaticParams() {
  return DEFAULT_TEMPLATES.map((t) => ({ id: t.id }));
}

export default async function EditPresetPage({ params }: PageProps<"/admin/presets/[id]">) {
  const { id } = await params;
  return <PresetEditorPage id={id} />;
}
