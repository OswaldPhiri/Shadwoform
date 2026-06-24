"use client";

import { Button } from "@/components/ui/button";
import { CyberCard } from "@/components/shared/CyberCard";
import { Target, Dumbbell, Zap, BookOpen, Activity, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background -z-10" />
        <div className="container mx-auto text-center max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold font-heading mb-6 tracking-tighter text-glow-cyan text-primary"
          >
            SHADOWFORM
          </motion.h1>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-2xl md:text-3xl font-medium mb-8 text-foreground"
          >
            Level Up Your Body
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Train boxing and calisthenics through structured progression systems designed to transform beginners into disciplined athletes.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/auth/login">
              <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8 glow-cyan bg-primary text-primary-foreground hover:bg-primary/90">
                Start Free Trial
              </Button>
            </Link>
            <Link href="#features">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 px-8 border-primary/50 text-primary hover:bg-primary/10">
                Explore Training
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4 bg-secondary/30 relative">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">The Training System</h2>
            <p className="text-muted-foreground text-lg">Everything you need to master your physical form.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <CyberCard delay={0.1}>
              <Target className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">Boxing Mastery</h3>
              <p className="text-muted-foreground">Interactive stance, punch, and defense guides with animated drills.</p>
            </CyberCard>
            <CyberCard delay={0.2}>
              <Dumbbell className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">Calisthenics Skill Trees</h3>
              <p className="text-muted-foreground">Progress from basic pushups to advanced bodyweight mastery.</p>
            </CyberCard>
            <CyberCard delay={0.3}>
              <Zap className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">RPG Progression</h3>
              <p className="text-muted-foreground">Earn XP, level up, and unlock achievements as you train.</p>
            </CyberCard>
            <CyberCard delay={0.4}>
              <BookOpen className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">Interactive Manuals</h3>
              <p className="text-muted-foreground">Study the mechanics of movement with our detailed, animated guides.</p>
            </CyberCard>
            <CyberCard delay={0.5}>
              <Activity className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">Advanced Timers</h3>
              <p className="text-muted-foreground">Round, HIIT, and EMOM timers that persist in the background.</p>
            </CyberCard>
            <CyberCard delay={0.6}>
              <ShieldCheck className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">Premium Mobile Experience</h3>
              <p className="text-muted-foreground">Installable PWA that feels and performs like a native app offline.</p>
            </CyberCard>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-8 text-glow-cyan text-primary">Unlock Your Potential</h2>
          <CyberCard className="max-w-md mx-auto border-primary/50 glow-cyan">
            <h3 className="text-2xl font-bold mb-2">Pro Training Arc</h3>
            <div className="text-4xl font-black mb-6">$9.99<span className="text-lg text-muted-foreground font-normal">/mo</span></div>
            <ul className="text-left space-y-4 mb-8 text-muted-foreground">
              <li className="flex items-center"><Zap className="w-5 h-5 mr-3 text-primary"/> All Premium Workouts</li>
              <li className="flex items-center"><Zap className="w-5 h-5 mr-3 text-primary"/> Full Calisthenics Skill Tree</li>
              <li className="flex items-center"><Zap className="w-5 h-5 mr-3 text-primary"/> Advanced Boxing Combinations</li>
              <li className="flex items-center"><Zap className="w-5 h-5 mr-3 text-primary"/> Advanced Analytics</li>
            </ul>
            <Link href="/auth/login">
              <Button className="w-full text-lg h-12 glow-cyan">Start 30-Day Free Trial</Button>
            </Link>
          </CyberCard>
        </div>
      </section>
    </div>
  );
}
