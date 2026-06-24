"use client";

import { CyberCard } from "@/components/shared/CyberCard";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Activity, Flame, Target, Trophy, Play } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [profile, setProfile] = useState<any>(null);
  const supabase = createClient();

  useEffect(() => {
    async function fetchProfile() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase.from("profiles").select("*").eq("id", user.id).single();
        setProfile(data);
      }
    }
    fetchProfile();
  }, []);

  const level = profile?.level || 1;
  const xp = profile?.xp || 0;
  const xpNeeded = level * 1000;
  const progressPercent = (xp / xpNeeded) * 100;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl md:text-4xl font-heading font-bold tracking-tight text-primary text-glow-cyan">
            Welcome back, {profile?.username || 'Fighter'}
          </h1>
          <p className="text-muted-foreground mt-2">Ready for your next training session?</p>
        </div>
        <Button className="glow-cyan hidden md:flex"><Play className="mr-2 w-4 h-4"/> Start Workout</Button>
      </header>

      {/* Progression Banner */}
      <CyberCard className="bg-primary/5 border-primary/20 glow-cyan">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full border-2 border-primary flex items-center justify-center bg-background shadow-[0_0_15px_rgba(0,240,255,0.3)]">
              <span className="text-2xl font-bold text-primary">{level}</span>
            </div>
            <div>
              <h3 className="font-bold text-lg">Level {level} Athlete</h3>
              <p className="text-sm text-muted-foreground">{xp} / {xpNeeded} XP to next level</p>
            </div>
          </div>
          <div className="flex-1 max-w-md w-full">
            <Progress value={progressPercent} className="h-3 bg-secondary" />
          </div>
        </div>
      </CyberCard>

      <div className="grid md:grid-cols-3 gap-6">
        <CyberCard delay={0.1}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-lg">Current Streak</h3>
            <Flame className="w-5 h-5 text-orange-500" />
          </div>
          <p className="text-3xl font-black">3 Days</p>
          <p className="text-sm text-muted-foreground mt-2">Keep the fire burning!</p>
        </CyberCard>
        
        <CyberCard delay={0.2}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-lg">Weekly Goal</h3>
            <Target className="w-5 h-5 text-primary" />
          </div>
          <p className="text-3xl font-black">4 / 5</p>
          <p className="text-sm text-muted-foreground mt-2">Workouts completed</p>
        </CyberCard>

        <CyberCard delay={0.3}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-lg">Total Volume</h3>
            <Activity className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-3xl font-black">12k</p>
          <p className="text-sm text-muted-foreground mt-2">Punches thrown</p>
        </CyberCard>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold font-heading">Recommended Path</h2>
          <CyberCard className="hover:cursor-pointer">
            <div className="flex gap-4">
              <div className="w-24 h-24 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                <Target className="w-10 h-10 text-primary opacity-50" />
              </div>
              <div className="flex flex-col justify-center">
                <div className="text-xs uppercase tracking-wider text-primary mb-1">Boxing Fundamentals</div>
                <h3 className="text-xl font-bold mb-2">The Perfect Jab</h3>
                <p className="text-sm text-muted-foreground">Master the most important punch in boxing with 3 new drills.</p>
              </div>
            </div>
          </CyberCard>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold font-heading">Recent Achievements</h2>
          <CyberCard>
            <div className="flex items-center gap-4 p-2">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Trophy className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-bold">First Blood</h4>
                <p className="text-sm text-muted-foreground">Completed your very first workout session.</p>
              </div>
            </div>
          </CyberCard>
        </div>
      </div>
    </div>
  );
}
