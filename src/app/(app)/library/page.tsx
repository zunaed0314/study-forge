import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export const metadata: Metadata = {
  title: "Library | Study Forge",
  description: "Browse and manage your study documents and flashcard decks.",
};

export default function LibraryPage() {
  return (
    <PagePlaceholder
      eyebrow="Coming soon"
      title="Library"
      description="Your saved documents, flashcard decks, and due-card counts will live here."
    />
  );
}
