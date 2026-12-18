import { useId } from "react";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

interface PagePlaceholderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PagePlaceholder({
  eyebrow,
  title,
  description,
}: PagePlaceholderProps) {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="flex flex-1 flex-col items-center justify-center"
    >
      <Reveal className="w-full max-w-lg">
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed bg-card/50 p-10 text-center">
          <span className="rounded-full border bg-muted px-3 py-1 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {eyebrow}
          </span>

          <h1
            id={headingId}
            className="font-heading text-3xl tracking-tight sm:text-4xl"
          >
            {title}
          </h1>

          <p className="max-w-md text-sm text-muted-foreground sm:text-base">
            {description}
          </p>

          <Button asChild variant="outline" className="mt-2">
            <Link href="/study">
              Go to Study Session
              <FiArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
