import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export const metadata: Metadata = {
  title: "Upload | Study Forge",
  description: "Upload PDFs or paste notes to generate study cards.",
};

export default function UploadPage() {
  return (
    <PagePlaceholder
      eyebrow="Coming soon"
      title="Upload & Generate"
      description="Drop a PDF or paste your notes here to turn them into flashcards and quiz questions."
    />
  );
}
