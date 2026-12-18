import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export const metadata: Metadata = {
  title: "Chat | Study Forge",
  description: "Ask questions and get cited answers from your own notes.",
};

export default function ChatPage() {
  return (
    <PagePlaceholder
      eyebrow="Coming soon"
      title="Chat with Notes"
      description="Pick a document and ask questions to get streamed answers grounded in your own material."
    />
  );
}
