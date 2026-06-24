import { create } from "zustand";

export type TimerMode = "round" | "hiit" | "emom";
export type TimerStatus = "idle" | "running" | "paused" | "resting" | "finished";

interface TimerConfig {
  mode: TimerMode;
  rounds: number;
  workSeconds: number;
  restSeconds: number;
}

interface TimerState {
  // Config
  config: TimerConfig;
  setConfig: (config: Partial<TimerConfig>) => void;

  // Runtime state
  status: TimerStatus;
  currentRound: number;
  secondsRemaining: number;
  isRestPhase: boolean;
  intervalId: number | null;

  // Actions
  start: () => void;
  pause: () => void;
  resume: () => void;
  reset: () => void;
  tick: () => void;
}

const DEFAULT_CONFIG: TimerConfig = {
  mode: "round",
  rounds: 3,
  workSeconds: 180, // 3 minutes
  restSeconds: 60,  // 1 minute
};

export const useTimerStore = create<TimerState>((set, get) => ({
  config: DEFAULT_CONFIG,
  status: "idle",
  currentRound: 1,
  secondsRemaining: DEFAULT_CONFIG.workSeconds,
  isRestPhase: false,
  intervalId: null,

  setConfig: (partial) => {
    const newConfig = { ...get().config, ...partial };
    set({
      config: newConfig,
      secondsRemaining: newConfig.workSeconds,
      currentRound: 1,
      status: "idle",
      isRestPhase: false,
    });
  },

  start: () => {
    const state = get();
    if (state.intervalId) clearInterval(state.intervalId);

    const id = window.setInterval(() => {
      get().tick();
    }, 1000);

    set({
      status: "running",
      intervalId: id,
      secondsRemaining: state.config.workSeconds,
      currentRound: 1,
      isRestPhase: false,
    });
  },

  pause: () => {
    const { intervalId } = get();
    if (intervalId) clearInterval(intervalId);
    set({ status: "paused", intervalId: null });
  },

  resume: () => {
    const id = window.setInterval(() => {
      get().tick();
    }, 1000);
    set({ status: "running", intervalId: id });
  },

  reset: () => {
    const { intervalId, config } = get();
    if (intervalId) clearInterval(intervalId);
    set({
      status: "idle",
      currentRound: 1,
      secondsRemaining: config.workSeconds,
      isRestPhase: false,
      intervalId: null,
    });
  },

  tick: () => {
    const state = get();
    const remaining = state.secondsRemaining - 1;

    if (remaining >= 0) {
      set({ secondsRemaining: remaining });
      return;
    }

    // Timer hit zero — transition
    if (state.isRestPhase) {
      // Rest phase ended, move to next round
      const nextRound = state.currentRound + 1;
      if (nextRound > state.config.rounds) {
        // All rounds done
        if (state.intervalId) clearInterval(state.intervalId);
        set({ status: "finished", intervalId: null, secondsRemaining: 0 });
        return;
      }
      set({
        currentRound: nextRound,
        isRestPhase: false,
        secondsRemaining: state.config.workSeconds,
        status: "running",
      });
    } else {
      // Work phase ended
      if (state.currentRound >= state.config.rounds) {
        // Last round, no rest needed
        if (state.intervalId) clearInterval(state.intervalId);
        set({ status: "finished", intervalId: null, secondsRemaining: 0 });
        return;
      }
      // Start rest phase
      set({
        isRestPhase: true,
        secondsRemaining: state.config.restSeconds,
        status: "resting",
      });
    }
  },
}));
