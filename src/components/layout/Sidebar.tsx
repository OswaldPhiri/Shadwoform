"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Target,
  Dumbbell,
  Activity,
  LineChart,
  Timer,
  User,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Boxing", href: "/boxing", icon: Target },
  { name: "Calisthenics", href: "/calisthenics", icon: Dumbbell },
  { name: "Workouts", href: "/workouts", icon: Activity },
  { name: "Progress", href: "/progress", icon: LineChart },
  { name: "Timer", href: "/timer", icon: Timer },
];

const bottomNavItems = [
  { name: "Profile", href: "/profile", icon: User },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <motion.aside
      initial={{ width: 240 }}
      animate={{ width: isCollapsed ? 80 : 240 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="hidden md:flex flex-col h-screen border-r border-border bg-card/50 backdrop-blur-md sticky top-0"
    >
      <div className="p-4 flex items-center justify-between h-20">
        {!isCollapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="font-heading font-bold text-2xl tracking-tighter text-glow-cyan text-primary"
          >
            SHADOWFORM
          </motion.div>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 rounded-full hover:bg-accent hover:text-accent-foreground transition-colors ml-auto"
        >
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname?.startsWith(item.href);
          return (
            <Link key={item.name} href={item.href}>
              <span
                className={cn(
                  "flex items-center px-3 py-3 rounded-xl transition-all duration-200 group relative",
                  isActive
                    ? "bg-primary/10 text-primary glow-cyan"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 rounded-xl border border-primary/50"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <item.icon size={24} className={cn("shrink-0", isCollapsed ? "mx-auto" : "mr-3")} />
                {!isCollapsed && (
                  <span className="font-medium">{item.name}</span>
                )}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-border/50 space-y-2">
        {bottomNavItems.map((item) => {
          const isActive = pathname?.startsWith(item.href);
          return (
            <Link key={item.name} href={item.href}>
              <span
                className={cn(
                  "flex items-center px-3 py-3 rounded-xl transition-all duration-200",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
              >
                <item.icon size={24} className={cn("shrink-0", isCollapsed ? "mx-auto" : "mr-3")} />
                {!isCollapsed && <span className="font-medium">{item.name}</span>}
              </span>
            </Link>
          );
        })}
      </div>
    </motion.aside>
  );
}
