import { cn } from "@/lib/utils";

interface TerminalWindowProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
}

export function TerminalWindow({
  children,
  title,
  className,
}: TerminalWindowProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border overflow-hidden shadow-2xl shadow-primary/5",
        className
      )}
    >
      <div className="h-10 bg-[#0a0a0a] flex items-center px-4 gap-2 border-b border-border">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <div className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
        {title && (
          <span className="flex-1 text-center text-xs text-muted-foreground font-mono">
            {title}
          </span>
        )}
      </div>
      <div className="bg-[#020202] p-6 font-mono text-sm leading-6 overflow-x-auto">
        {children}
      </div>
    </div>
  );
}
