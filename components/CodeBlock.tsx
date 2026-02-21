import { cn } from "@/lib/utils";

interface CodeBlockProps {
  code: string;
  filename?: string;
  className?: string;
}

function highlightYaml(code: string): React.ReactNode[] {
  return code.split("\n").map((line, i) => {
    const parts: React.ReactNode[] = [];

    if (line.trimStart().startsWith("#")) {
      parts.push(
        <span key="comment" className="text-muted-foreground">
          {line}
        </span>
      );
    } else if (line.includes(":")) {
      const colonIdx = line.indexOf(":");
      const key = line.slice(0, colonIdx);
      const value = line.slice(colonIdx);
      parts.push(
        <span key="key" className="text-primary">
          {key}
        </span>
      );
      if (value.includes('"') || value.includes("'")) {
        parts.push(
          <span key="val" className="text-green-400">
            {value}
          </span>
        );
      } else {
        parts.push(
          <span key="val" className="text-foreground">
            {value}
          </span>
        );
      }
    } else if (line.trimStart().startsWith("-")) {
      const dashIdx = line.indexOf("-");
      const indent = line.slice(0, dashIdx);
      const rest = line.slice(dashIdx);
      parts.push(
        <span key="indent">{indent}</span>,
        <span key="rest" className="text-foreground">
          {rest}
        </span>
      );
    } else {
      parts.push(
        <span key="text" className="text-foreground">
          {line}
        </span>
      );
    }

    return (
      <div key={i} className="leading-6">
        {parts}
      </div>
    );
  });
}

export function CodeBlock({ code, filename, className }: CodeBlockProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border overflow-hidden",
        className
      )}
    >
      {filename && (
        <div className="h-10 bg-[#0a0a0a] flex items-center px-4 border-b border-border">
          <span className="text-xs text-muted-foreground font-mono">
            {filename}
          </span>
        </div>
      )}
      <div className="bg-[#020202] p-6 font-mono text-sm overflow-x-auto">
        {highlightYaml(code)}
      </div>
    </div>
  );
}
