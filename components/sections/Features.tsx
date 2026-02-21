"use client";

import {
  Clock,
  UserX,
  FileSearch,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/SectionHeading";
import { ScrollReveal } from "@/components/ScrollReveal";
import { GlowBackground } from "@/components/GlowBackground";
import { FEATURES } from "@/lib/constants";

const iconMap: Record<string, LucideIcon> = {
  Clock,
  UserX,
  FileSearch,
  ShieldCheck,
};

export function Features() {
  return (
    <section className="relative py-24 md:py-32">
      <GlowBackground variant="features" />
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <SectionHeading
            badge="Health Checks"
            title="Three checks. One score."
            subtitle="Rotary runs three health checks against each secret and computes a score from 0–100. Critical = 1.0 deduction, Warning = 0.5."
          />
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6">
          {FEATURES.map((feature, i) => {
            const Icon = iconMap[feature.icon];
            return (
              <ScrollReveal key={feature.title} delay={i * 0.1}>
                <Card
                  hover
                  glow={feature.glow as "purple" | "green" | "amber" | "red"}
                  className="p-8 h-full"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
