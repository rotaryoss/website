"use client";

import { Terminal, CircleCheck, Settings, Workflow } from "lucide-react";
import { CodeBlock } from "@/components/CodeBlock";
import { SectionHeading } from "@/components/SectionHeading";
import { ScrollReveal } from "@/components/ScrollReveal";
import { GlowBackground } from "@/components/GlowBackground";
import { CI_YAML } from "@/lib/constants";

const bullets = [
  {
    icon: Terminal,
    text: "rotary check exits with code 2 if health score drops below threshold",
  },
  {
    icon: Workflow,
    text: "Works in any CI system — GitHub Actions, GitLab CI, CircleCI",
  },
  {
    icon: Settings,
    text: "Configure your own threshold with --threshold (default: 70)",
  },
  {
    icon: CircleCheck,
    text: "JSON output mode for machine-readable results in pipelines",
  },
];

export function CIIntegration() {
  return (
    <section className="relative py-24 md:py-32">
      <GlowBackground variant="subtle" />
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <SectionHeading
            badge="CI / CD"
            title="Enforce secret health in CI"
            subtitle="Add one step to your pipeline. Every push checks that your secrets are healthy."
          />
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <ScrollReveal direction="left">
            <div className="space-y-6">
              {bullets.map((bullet) => (
                <div key={bullet.text} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <bullet.icon className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {bullet.text}
                  </p>
                </div>
              ))}

              <div className="glass-card rounded-lg p-4 font-mono text-sm mt-8">
                <span className="text-muted-foreground">$ </span>
                <span className="text-white">rotary check --threshold 70</span>
                <br />
                <span className="text-severity-ok">
                  check passed: health score 85 {">"}= threshold 70
                </span>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <CodeBlock
              code={CI_YAML}
              filename=".github/workflows/secret-health.yml"
            />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
