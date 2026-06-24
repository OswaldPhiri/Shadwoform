"use client";

import { CyberCard } from "@/components/shared/CyberCard";
import progressionData from "@/data/calisthenics/progression.json";
import Link from "next/link";
import { Dumbbell, ArrowRight, Lock } from "lucide-react";

export default function CalisthenicsHub() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h1 className="text-4xl font-heading font-bold tracking-tight text-primary text-glow-cyan mb-2">
          Calisthenics Training
        </h1>
        <p className="text-muted-foreground">
          Master bodyweight movements through progressive overload.
        </p>
      </header>

      <section>
        <h2 className="text-2xl font-bold font-heading mb-2">{progressionData.title}</h2>
        <p className="text-sm text-muted-foreground mb-6">Difficulty: {progressionData.difficulty}</p>

        {/* Skill Tree Visualization */}
        <div className="relative">
          {/* Vertical connecting line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-primary/10 hidden md:block" />

          <div className="space-y-6">
            {progressionData.modules.map((mod, index) => {
              const isUnlocked = true; // All unlocked for MVP

              return (
                <Link key={mod.slug} href={`/calisthenics/${mod.slug}`}>
                  <CyberCard
                    delay={index * 0.15}
                    className={`ml-0 md:ml-16 relative hover:cursor-pointer group ${
                      isUnlocked ? "border-primary/20" : "border-border opacity-50"
                    }`}
                  >
                    {/* Node dot on the skill tree line */}
                    <div className="absolute -left-[4.15rem] top-1/2 -translate-y-1/2 hidden md:flex">
                      <div
                        className={`w-5 h-5 rounded-full border-2 ${
                          isUnlocked
                            ? "border-primary bg-primary/30 shadow-[0_0_10px_rgba(0,240,255,0.4)]"
                            : "border-muted bg-muted"
                        }`}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                          {isUnlocked ? (
                            <Dumbbell className="w-6 h-6 text-primary" />
                          ) : (
                            <Lock className="w-5 h-5 text-muted-foreground" />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-primary/70">
                              Level {mod.level}
                            </span>
                          </div>
                          <h3 className="font-bold text-xl">{mod.title}</h3>
                          <p className="text-sm text-muted-foreground">Target: {mod.reps}</p>
                        </div>
                      </div>
                      {isUnlocked && (
                        <div className="text-primary group-hover:translate-x-2 transition-transform">
                          <ArrowRight className="w-5 h-5" />
                        </div>
                      )}
                    </div>
                  </CyberCard>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
