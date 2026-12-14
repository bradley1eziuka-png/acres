import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import type { ServiceFaq } from "@/config/site";

export function FaqAccordion({
  faqs,
  className,
  variant = "light",
}: {
  faqs: ServiceFaq[];
  className?: string;
  variant?: "light" | "dark";
}) {
  const dark = variant === "dark";
  return (
    <Accordion type="single" collapsible className={cn("w-full", className)}>
      {faqs.map((f, i) => (
        <AccordionItem
          key={i}
          value={`item-${i}`}
          className={cn("border-b", dark ? "border-white/15" : "border-border")}
        >
          <AccordionTrigger
            className={cn(
              "text-left text-base font-semibold",
              dark ? "text-white hover:no-underline" : "text-foreground",
            )}
          >
            {f.question}
          </AccordionTrigger>
          <AccordionContent
            className={cn(
              "text-sm leading-relaxed",
              dark ? "text-white/70" : "text-muted-foreground",
            )}
          >
            {f.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
