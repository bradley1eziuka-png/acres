import { cn } from "@/lib/utils";

export function SectionLabel({ children, className }: { children: string; className?: string }) {
  return (
    <span className={cn("text-xs font-bold uppercase tracking-[0.18em] text-accent", className)}>
      {children}
    </span>
  );
}

export function Section({
  id,
  children,
  className,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn(className)}>
      {children}
    </section>
  );
}
