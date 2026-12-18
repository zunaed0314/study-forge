import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export const metadata: Metadata = {
  title: "Stats | Study Forge",
  description: "Track your review streak, accuracy, and upcoming cards.",
};

export default function StatsPage() {
  return (
    <PagePlaceholder
      eyebrow="Coming soon"
      title="Progress & Stats"
      description="Your review streak, accuracy charts, and upcoming spaced-repetition forecast will appear here."
    />
  );
}
