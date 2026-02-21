import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  badge,
  title,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-16",
        align === "center" && "text-center",
        align === "left" && "text-left"
      )}
    >
      {badge && <Badge className="mb-4">{badge}</Badge>}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mt-2">
        <span className="text-gradient-primary">{title}</span>
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-muted-foreground text-lg mt-4 max-w-2xl",
            align === "center" && "mx-auto"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
