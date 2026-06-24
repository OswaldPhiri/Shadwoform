"use client";

import { useTimerStore, TimerMode } from "@/lib/stores/timerStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Play, Pause, RotateCcw, Timer } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";

function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

const MODE_PRESETS: Record<TimerMode, { rounds: number; workSeconds: number; restSeconds: number; label: string }> = {
  round: { rounds: 3, workSeconds: 180, restSeconds: 60, label: "Boxing Rounds" },
  hiit:  { rounds: 8, workSeconds: 20,  restSeconds: 10, label: "HIIT Tabata" },
  emom:  { rounds: 10, workSeconds: 60, restSeconds: 0,  label: "EMOM" },
};

export function TimerWidget() {
  const {
    config,
    setConfig,
    status,
    currentRound,
    secondsRemaining,
    isRestPhase,
    start,
    pause,
    resume,
    reset,
  } = useTimerStore();

  // Beep on phase transitions
  useEffect(() => {
    if (status === "resting" || status === "finished") {
      try {
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = status === "finished" ? 880 : 440;
        gain.gain.value = 0.3;
        osc.start();
        osc.stop(ctx.currentTime + 0.2);
      } catch {}
    }
  }, [status, currentRound]);

  const isActive = status === "running" || status === "paused" || status === "resting";
  const progress = isRestPhase
    ? 1 - secondsRemaining / (config.restSeconds || 1)
    : 1 - secondsRemaining / (config.workSeconds || 1);

  const ringColor = isRestPhase ? "stroke-blue-400" : "stroke-primary";

  return (
    <div className="space-y-8">
      {/* Mode Selector */}
      {!isActive && status !== "finished" && (
        <div className="flex gap-3 justify-center">
          {(Object.keys(MODE_PRESETS) as TimerMode[]).map((mode) => (
            <Button
              key={mode}
              variant={config.mode === mode ? "default" : "outline"}
              onClick={() => {
                const preset = MODE_PRESETS[mode];
                setConfig({ mode, ...preset });
              }}
              className={config.mode === mode ? "glow-cyan" : "border-primary/30 text-primary hover:bg-primary/10"}
            >
              {MODE_PRESETS[mode].label}
            </Button>
          ))}
        </div>
      )}

      {/* Timer Display */}
      <div className="flex flex-col items-center justify-center">
        <div className="relative w-64 h-64 md:w-80 md:h-80">
          {/* SVG Ring */}
          <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
            <circle
              cx="100" cy="100" r="90"
              fill="none"
              stroke="hsl(var(--secondary))"
              strokeWidth="6"
            />
            <motion.circle
              cx="100" cy="100" r="90"
              fill="none"
              className={ringColor}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 90}
              animate={{ strokeDashoffset: 2 * Math.PI * 90 * (1 - progress) }}
              transition={{ duration: 0.5, ease: "linear" }}
              style={{ filter: "drop-shadow(0 0 8px rgba(0, 240, 255, 0.5))" }}
            />
          </svg>
          {/* Center Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.span
                key={secondsRemaining}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                transition={{ duration: 0.15 }}
                className="text-5xl md:text-7xl font-bold font-heading tracking-tighter tabular-nums"
              >
                {formatTime(secondsRemaining)}
              </motion.span>
            </AnimatePresence>
            <span className={`text-sm font-bold uppercase tracking-wider mt-2 ${isRestPhase ? "text-blue-400" : "text-primary"}`}>
              {status === "finished"
                ? "Complete!"
                : isRestPhase
                ? "Rest"
                : status === "idle"
                ? "Ready"
                : "Work"}
            </span>
          </div>
        </div>

        {/* Round Indicator */}
        <div className="flex gap-2 mt-6">
          {Array.from({ length: config.rounds }).map((_, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                i < currentRound
                  ? "bg-primary shadow-[0_0_8px_rgba(0,240,255,0.5)]"
                  : i === currentRound - 1 && isActive
                  ? "bg-primary animate-pulse"
                  : "bg-secondary"
              }`}
            />
          ))}
        </div>
        <p className="text-muted-foreground text-sm mt-2">
          Round {currentRound} / {config.rounds}
        </p>
      </div>

      {/* Controls */}
      <div className="flex justify-center gap-4">
        {status === "idle" && (
          <Button size="lg" onClick={start} className="h-14 px-10 text-lg glow-cyan">
            <Play className="mr-2 w-5 h-5" /> Start
          </Button>
        )}
        {status === "running" || status === "resting" ? (
          <Button size="lg" onClick={pause} variant="outline" className="h-14 px-10 text-lg border-primary/50">
            <Pause className="mr-2 w-5 h-5" /> Pause
          </Button>
        ) : null}
        {status === "paused" && (
          <>
            <Button size="lg" onClick={resume} className="h-14 px-10 text-lg glow-cyan">
              <Play className="mr-2 w-5 h-5" /> Resume
            </Button>
            <Button size="lg" onClick={reset} variant="outline" className="h-14 px-10 text-lg border-destructive/50 text-destructive">
              <RotateCcw className="mr-2 w-5 h-5" /> Reset
            </Button>
          </>
        )}
        {status === "finished" && (
          <Button size="lg" onClick={reset} className="h-14 px-10 text-lg glow-cyan">
            <RotateCcw className="mr-2 w-5 h-5" /> New Session
          </Button>
        )}
      </div>

      {/* Config Panel (only when idle) */}
      {status === "idle" && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="grid grid-cols-3 gap-4 max-w-md mx-auto pt-4"
        >
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Rounds</Label>
            <Input
              type="number"
              min={1}
              max={99}
              value={config.rounds}
              onChange={(e) => setConfig({ rounds: parseInt(e.target.value) || 1 })}
              className="bg-background/50 text-center"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Work (sec)</Label>
            <Input
              type="number"
              min={5}
              max={600}
              value={config.workSeconds}
              onChange={(e) => {
                const v = parseInt(e.target.value) || 5;
                setConfig({ workSeconds: v });
              }}
              className="bg-background/50 text-center"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Rest (sec)</Label>
            <Input
              type="number"
              min={0}
              max={300}
              value={config.restSeconds}
              onChange={(e) => setConfig({ restSeconds: parseInt(e.target.value) || 0 })}
              className="bg-background/50 text-center"
            />
          </div>
        </motion.div>
      )}
    </div>
  );
}
