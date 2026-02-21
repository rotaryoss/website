"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { TerminalLine } from "@/lib/constants";

interface TerminalTypewriterProps {
  lines: readonly TerminalLine[];
  typingSpeed?: number;
  lineDelay?: number;
  startDelay?: number;
}

const lineStyles: Record<string, string> = {
  command: "text-white",
  blank: "",
  header: "text-white font-bold",
  subheader: "text-muted-foreground",
  critical: "",
  warning: "",
  ok: "",
  score: "text-white font-bold",
};

function StyledLine({ line }: { line: TerminalLine }) {
  if (line.type === "critical") {
    return (
      <span>
        <span className="text-severity-critical">{"\u25cf"} </span>
        <span className="text-severity-critical font-bold">CRITICAL</span>
        <span className="text-white">
          {"   "}STRIPE_SECRET_KEY{"        "}
        </span>
        <span className="text-muted-foreground">
          last rotated 187 days ago{"    "}no owner assigned
        </span>
      </span>
    );
  }

  if (line.type === "warning") {
    return (
      <span>
        <span className="text-severity-warning">{"\u25cf"} </span>
        <span className="text-severity-warning font-bold">WARNING </span>
        <span className="text-white">
          {"   "}SENDGRID_API_KEY{"         "}
        </span>
        <span className="text-muted-foreground">last rotated 94 days ago</span>
      </span>
    );
  }

  if (line.type === "ok") {
    const isDb = line.text.includes("DATABASE_URL");
    return (
      <span>
        <span className="text-severity-ok">{"\u2713"} </span>
        <span className="text-severity-ok">OK </span>
        <span className="text-white">
          {"        "}
          {isDb ? "DATABASE_URL" : "REDIS_URL"}
          {isDb ? "             " : "                "}
        </span>
        <span className="text-muted-foreground">
          rotated {isDb ? "12" : "31"} days ago
        </span>
      </span>
    );
  }

  if (line.type === "score") {
    return (
      <span>
        <span className="text-white">{"  Health score: "}</span>
        <span className="text-severity-warning font-bold">61/100</span>
      </span>
    );
  }

  return <span className={lineStyles[line.type]}>{line.text}</span>;
}

export function TerminalTypewriter({
  lines,
  typingSpeed = 40,
  lineDelay = 100,
  startDelay = 800,
}: TerminalTypewriterProps) {
  const [phase, setPhase] = useState<"waiting" | "typing" | "output">(
    "waiting"
  );
  const [typedText, setTypedText] = useState("");
  const [visibleLines, setVisibleLines] = useState(0);
  const commandText = lines[0].text;

  // Phase 1: Wait
  useEffect(() => {
    const timer = setTimeout(() => setPhase("typing"), startDelay);
    return () => clearTimeout(timer);
  }, [startDelay]);

  // Phase 2: Type command
  useEffect(() => {
    if (phase !== "typing") return;
    let idx = 0;
    const interval = setInterval(() => {
      idx += 1;
      setTypedText(commandText.slice(0, idx));
      if (idx >= commandText.length) {
        clearInterval(interval);
        setTimeout(() => setPhase("output"), 500);
      }
    }, typingSpeed);
    return () => clearInterval(interval);
  }, [phase, commandText, typingSpeed]);

  // Phase 3: Show output lines
  useEffect(() => {
    if (phase !== "output") return;
    let idx = 0;
    const remaining = lines.length - 1; // skip command line
    const interval = setInterval(() => {
      idx += 1;
      setVisibleLines(idx);
      if (idx >= remaining) {
        clearInterval(interval);
      }
    }, lineDelay);
    return () => clearInterval(interval);
  }, [phase, lines, lineDelay]);

  return (
    <div className="space-y-0">
      {/* Command line */}
      <div className="flex">
        <span className="text-white">
          {phase === "waiting" ? "" : typedText}
        </span>
        {phase !== "output" && (
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="text-white ml-px"
          >
            {"\u2588"}
          </motion.span>
        )}
      </div>

      {/* Output lines */}
      {phase === "output" &&
        lines.slice(1, 1 + visibleLines).map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.15 }}
            className={cn("whitespace-pre", line.type === "blank" && "h-5")}
          >
            {line.type !== "blank" && <StyledLine line={line} />}
          </motion.div>
        ))}

      {/* Blinking cursor at end */}
      {phase === "output" && visibleLines >= lines.length - 1 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="text-white"
          >
            {"\u2588"}
          </motion.span>
        </motion.div>
      )}
    </div>
  );
}
