"use client";

import { TimerWidget } from "@/components/workout/TimerWidget";

export default function TimerPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="text-center">
        <h1 className="text-4xl font-heading font-bold tracking-tight text-primary text-glow-cyan mb-2">
          Training Timer
        </h1>
        <p className="text-muted-foreground">
          Select a mode and configure your session.
        </p>
      </header>

      <TimerWidget />
    </div>
  );
}
