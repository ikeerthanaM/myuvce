import type { Metadata } from "next";
import MdxEditorClient from "@/components/editor/MdxEditorClient";

export const metadata: Metadata = {
  title: "MDX Article Editor",
  description:
    "Write, preview, and export MDX articles with custom MyUVCE components ready for GitHub submission.",
  alternates: {
    canonical: "/editor",
  },
};

export default function EditorPage() {
  return <MdxEditorClient />;
}
