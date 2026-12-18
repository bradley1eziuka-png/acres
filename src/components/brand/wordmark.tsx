import { site } from "@/config/site";
import { cn } from "@/lib/utils";

// Header lockup: the client's real house-and-tools logo mark on a light tile, followed by the
// business name as text (the full stacked logo is too detailed to read at header height).
// `full` renders the complete supplied logo (house, name and tagline) for larger placements.
export function Wordmark({
  className,
  variant = "light",
  full = false,
}: {
  className?: string;
  variant?: "light" | "dark";
  full?: boolean;
}) {
  const isLight = variant === "light";
  if (full) {
    return (
      <span className={cn("inline-block rounded-xl bg-white p-3 shadow-sm", className)}>
        <img
          src={site.logoFull}
          alt={`${site.businessName} logo — "${site.tagline}"`}
          width={site.logoFullWidth}
          height={site.logoFullHeight}
          loading="lazy"
          className="h-auto w-40 sm:w-44"
        />
      </span>
    );
  }
  return (
    <span className={cn("flex items-center gap-2.5 select-none", className)}>
      <span className="flex h-11 items-center rounded-md bg-white px-1.5 shadow-sm lg:h-12">
        <img
          src={site.logoMark}
          alt=""
          width={site.logoMarkWidth}
          height={site.logoMarkHeight}
          className="h-8 w-auto lg:h-9"
        />
      </span>
      <span
        className={cn(
          "flex flex-col font-extrabold leading-none tracking-tight",
          isLight ? "text-white" : "text-foreground",
        )}
      >
        <span className="text-lg lg:text-xl">{site.logoText}</span>{" "}
        {site.logoSuffix ? (
          <span className="mt-1 text-[11px] font-bold uppercase tracking-[0.12em] text-accent lg:text-xs">
            {site.logoSuffix}
          </span>
        ) : null}
      </span>
    </span>
  );
}
