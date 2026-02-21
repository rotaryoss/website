"use client";

import { FileCode, Key, Cloud, Lock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/SectionHeading";
import { ScrollReveal } from "@/components/ScrollReveal";
import { CONNECTORS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  dotenv: FileCode,
  doppler: Key,
  aws: Cloud,
  vault: Lock,
};

export function Connectors() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <SectionHeading
            badge="Connectors"
            title="Works with your existing vaults"
            subtitle="No migration required. Rotary reads from where your secrets already live. Each connector implements the SecretSource trait."
          />
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {CONNECTORS.map((connector, i) => {
            const Icon = iconMap[connector.name];
            const isPlanned = connector.status === "planned";
            return (
              <ScrollReveal key={connector.name} delay={i * 0.1}>
                <Card
                  hover={!isPlanned}
                  glow={isPlanned ? "none" : "purple"}
                  className={cn("p-6 h-full", isPlanned && "opacity-60")}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{connector.label}</h3>
                        <Badge status={connector.status} />
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {connector.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
