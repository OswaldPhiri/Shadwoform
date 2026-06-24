"use client";

import { CyberCard } from "@/components/shared/CyberCard";
import boxingData from "@/data/boxing/basics.json";
import Link from "next/link";
import { Target, ArrowRight } from "lucide-react";

export default function BoxingHub() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h1 className="text-4xl font-heading font-bold tracking-tight text-primary text-glow-cyan mb-2">
          Boxing Training
        </h1>
        <p className="text-muted-foreground">Master the sweet science from the ground up.</p>
      </header>

      <section>
        <h2 className="text-2xl font-bold font-heading mb-6">{boxingData.title}</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {boxingData.modules.map((mod, index) => (
            <Link key={mod.slug} href={`/boxing/${mod.slug}`}>
              <CyberCard delay={index * 0.1} className="h-full flex flex-col hover:cursor-pointer group border-primary/20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl">{mod.title}</h3>
                    <p className="text-sm text-muted-foreground">~{mod.estimatedMinutes} mins</p>
                  </div>
                </div>
                <div className="mt-auto pt-4 flex items-center text-primary font-medium group-hover:translate-x-2 transition-transform">
                  Start Manual <ArrowRight className="w-4 h-4 ml-2" />
                </div>
              </CyberCard>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
