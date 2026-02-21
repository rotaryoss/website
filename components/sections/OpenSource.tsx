"use client";

import { useState } from "react";
import { Github, Scale, Package, Beer, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollReveal } from "@/components/ScrollReveal";
import { GlowBackground } from "@/components/GlowBackground";

const stats = [
  { icon: Scale, label: "MIT Licensed" },
  { icon: Package, label: "Published on crates.io" },
  { icon: Beer, label: "Homebrew ready" },
];

function CopyableCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="glass-card rounded-lg px-4 py-2 flex items-center gap-3 font-mono text-xs hover:border-primary/30 transition-colors cursor-pointer group"
    >
      <span className="text-muted-foreground">$</span>
      <span className="text-foreground">{command}</span>
      {copied ? (
        <Check className="w-3.5 h-3.5 text-severity-ok" />
      ) : (
        <Copy className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground transition-colors" />
      )}
    </button>
  );
}

export function OpenSource() {
  return (
    <section className="relative py-24 md:py-32">
      <GlowBackground variant="features" />
      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <ScrollReveal>
          <Card className="p-10 md:p-16 text-center relative overflow-hidden">
            {/* Gradient border accent */}
            <div className="absolute inset-0 rounded-2xl p-px bg-gradient-to-b from-primary/20 to-transparent pointer-events-none" />

            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Scale className="w-7 h-7 text-primary" />
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
                <span className="text-gradient-primary">Free forever.</span>{" "}
                Open source.
              </h2>

              <p className="text-muted-foreground text-lg mt-4 max-w-xl mx-auto">
                Rotary is MIT licensed and always will be. No cloud dependency,
                no vendor lock-in, no pricing page. Your secrets stay yours.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-6 mt-8">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <stat.icon className="w-4 h-4 text-primary" />
                    {stat.label}
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
                <Button variant="glow" size="lg" asChild>
                  <a
                    href="https://github.com/rotaryoss/rotary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="w-5 h-5" />
                    View on GitHub
                  </a>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <a
                    href="https://github.com/rotaryoss/rotary#readme"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read the Docs
                  </a>
                </Button>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
                <CopyableCommand command="brew install rotaryoss/tap/rotary" />
                <CopyableCommand command="cargo install rotaryoss-cli" />
              </div>
            </div>
          </Card>
        </ScrollReveal>
      </div>
    </section>
  );
}
