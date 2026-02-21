"use client";

import { useState } from "react";
import { Github, Copy, Check } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TerminalWindow } from "@/components/TerminalWindow";
import { TerminalTypewriter } from "@/components/TerminalTypewriter";
import { GlowBackground } from "@/components/GlowBackground";
import { GridPattern } from "@/components/GridPattern";
import { TERMINAL_LINES } from "@/lib/constants";

function InstallCommand() {
  const [copied, setCopied] = useState(false);
  const command = "brew install rotaryoss/tap/rotary";

  const handleCopy = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="glass-card rounded-lg px-4 py-2.5 flex items-center gap-3 font-mono text-sm hover:border-primary/30 transition-colors cursor-pointer group"
    >
      <span className="text-muted-foreground">$</span>
      <span className="text-foreground">{command}</span>
      {copied ? (
        <Check className="w-4 h-4 text-severity-ok" />
      ) : (
        <Copy className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
      )}
    </button>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <GlowBackground variant="hero" />
      <GridPattern />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Badge>Open Source Secret Health Auditing</Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mt-8"
        >
          Know which secrets are{" "}
          <span className="text-gradient-primary">stale, unowned,</span> or
          unused.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mt-6"
        >
          Rotary connects to your secret managers, reads only metadata — never
          the values — and gives you a health report. No migration. No storage.
          No trust problem.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
          id="install"
        >
          <InstallCommand />
          <Button variant="glow" size="lg" asChild>
            <a
              href="https://github.com/rotaryoss/rotary"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-5 h-5" />
              Star on GitHub
            </a>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 max-w-3xl mx-auto"
        >
          <TerminalWindow title="rotary scan">
            <TerminalTypewriter lines={TERMINAL_LINES} />
          </TerminalWindow>
        </motion.div>
      </div>
    </section>
  );
}
