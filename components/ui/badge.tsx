import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  status?: "available" | "planned";
}

export function Badge({ status, className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium",
        status === "available" &&
          "bg-severity-ok/10 text-severity-ok border border-severity-ok/20",
        status === "planned" &&
          "bg-muted/50 text-muted-foreground border border-border",
        !status &&
          "bg-white/5 text-primary border border-white/10 uppercase tracking-wider font-semibold",
        className
      )}
      {...props}
    >
      {status && (
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            status === "available" && "bg-severity-ok",
            status === "planned" && "bg-muted-foreground"
          )}
        />
      )}
      {children || (status === "available" ? "Available" : "Planned")}
    </span>
  );
}
