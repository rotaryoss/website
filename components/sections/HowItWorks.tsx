"use client";

import { Plug, Scan, FileCheck, type LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/SectionHeading";
import { ScrollReveal } from "@/components/ScrollReveal";
import { STEPS } from "@/lib/constants";

const iconMap: Record<string, LucideIcon> = { Plug, Scan, FileCheck };

export function HowItWorks() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <SectionHeading
            badge="How It Works"
            title="Three steps to healthier secrets"
            subtitle="No migration. No new vault. Rotary reads from where your secrets already live."
          />
        </ScrollReveal>

        <div className="grid lg:grid-cols-3 gap-8">
          {STEPS.map((step, i) => {
            const Icon = iconMap[step.icon];
            return (
              <ScrollReveal key={step.title} delay={i * 0.15}>
                <Card className="p-8 relative overflow-hidden h-full">
                  <span className="absolute top-4 right-6 text-6xl font-bold text-white/[0.03] select-none">
                    {step.number}
                  </span>
                  <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </Card>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Connector lines (desktop only) */}
        <div className="hidden lg:flex justify-center mt-[-220px] mb-[160px] pointer-events-none">
          <div className="flex items-center gap-0 w-full max-w-4xl px-20">
            <div className="flex-1 border-t-2 border-dashed border-border" />
            <div className="px-2 text-muted-foreground text-xs">→</div>
            <div className="flex-1 border-t-2 border-dashed border-border" />
            <div className="px-2 text-muted-foreground text-xs">→</div>
            <div className="flex-1 border-t-2 border-dashed border-border" />
          </div>
        </div>
      </div>
    </section>
  );
}
