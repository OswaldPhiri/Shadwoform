"use client";

import { CyberCard } from "@/components/shared/CyberCard";
import { Button } from "@/components/ui/button";
import { CheckCircle2, AlertTriangle, BookOpen } from "lucide-react";

interface ManualModule {
  slug: string;
  title: string;
  estimatedMinutes?: number;
  level?: number;
  reps?: string;
  steps: string[];
  mistakes?: string[];
}

interface ManualViewerProps {
  module: ManualModule;
  onComplete?: () => void;
}

export function ManualViewer({ module, onComplete }: ManualViewerProps) {
  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <header className="mb-8">
        <div className="flex items-center gap-3 text-primary mb-2">
          <BookOpen className="w-5 h-5" />
          <span className="text-sm font-bold uppercase tracking-wider text-glow-cyan">Interactive Manual</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-heading font-bold mb-2">{module.title}</h1>
        <div className="flex gap-4 text-sm text-muted-foreground">
          {module.estimatedMinutes && <span>Time: ~{module.estimatedMinutes} mins</span>}
          {module.level && <span>Level {module.level}</span>}
          {module.reps && <span>Target: {module.reps}</span>}
        </div>
      </header>

      <CyberCard delay={0.1}>
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <CheckCircle2 className="text-primary w-5 h-5" /> Execution Steps
        </h2>
        <ul className="space-y-4">
          {module.steps.map((step, index) => (
            <li key={index} className="flex gap-4 items-start">
              <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 font-bold">
                {index + 1}
              </div>
              <p className="pt-1 text-muted-foreground leading-relaxed">{step}</p>
            </li>
          ))}
        </ul>
      </CyberCard>

      {module.mistakes && module.mistakes.length > 0 && (
        <CyberCard delay={0.2} className="border-destructive/30 bg-destructive/5">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-destructive">
            <AlertTriangle className="w-5 h-5" /> Common Mistakes
          </h2>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            {module.mistakes.map((mistake, index) => (
              <li key={index}>{mistake}</li>
            ))}
          </ul>
        </CyberCard>
      )}

      <div className="pt-6">
        <Button onClick={onComplete} className="w-full h-14 text-lg glow-cyan bg-primary text-primary-foreground hover:bg-primary/90">
          Mark as Completed
        </Button>
      </div>
    </div>
  );
}
