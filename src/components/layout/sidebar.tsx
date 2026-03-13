"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Activity,
  BrainCircuit,
  CalendarClock,
  Leaf,
  Settings,
  LogOut
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Energy Monitor", href: "/energy-monitor", icon: Activity },
  { name: "AI Insights", href: "/ai-insights", icon: BrainCircuit },
  { name: "Load Scheduler", href: "/load-scheduler", icon: CalendarClock },
  { name: "Carbon Tracker", href: "/carbon-tracker", icon: Leaf },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <div className="hidden md:flex flex-col w-64 bg-background border-r border-white/5 h-screen fixed top-0 left-0 z-50">
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-10">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
            <Activity className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-tight text-white m-0 leading-none">GARUDA</h1>
            <span className="text-xs text-primary/80 font-mono tracking-widest uppercase">Intelligence</span>
          </div>
        </div>

        <div className="mb-8">
          <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-4 px-3">
            Navigation
          </p>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all group duration-200",
                    isActive
                      ? "bg-white/10 text-primary"
                      : "text-muted-foreground hover:bg-white/5 hover:text-white"
                  )}
                  style={
                    isActive
                      ? { borderLeft: "4px solid var(--color-primary)", paddingLeft: "8px" }
                      : { borderLeft: "4px solid transparent", paddingLeft: "8px" }
                  }
                >
                  <Icon
                    className={cn(
                      "mr-3 w-5 h-5 flex-shrink-0 transition-colors",
                      isActive ? "text-primary filter drop-shadow-[0_0_8px_rgba(0,255,136,0.5)]" : "text-muted-foreground group-hover:text-white/70"
                    )}
                  />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="mt-auto p-6 border-t border-white/5">
        <div className="mb-4">
          <p className="text-sm font-medium text-white line-clamp-1">{user?.campusName || "State Overview"}</p>
          <p className="text-xs text-muted-foreground">{user?.role}</p>
        </div>

        <div className="space-y-1">
          <Link
            href="/settings"
            className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:bg-white/5 hover:text-white transition-colors"
          >
            <Settings className="mr-3 w-4 h-4" />
            Settings
          </Link>
          <button
            onClick={() => logout()}
            className="w-full flex items-center px-3 py-2 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
          >
            <LogOut className="mr-3 w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}

export function MobileNav() {
  const pathname = usePathname();

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0B1120]/90 backdrop-blur-xl border-t border-white/10 z-50 px-6 py-3 pb-safe flex justify-between items-center">
      {navItems.slice(0, 4).map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-col items-center justify-center p-2 rounded-xl transition-all",
              isActive ? "text-primary" : "text-muted-foreground"
            )}
          >
            <Icon className={cn("w-6 h-6 mb-1", isActive && "filter drop-shadow-[0_0_8px_rgba(0,255,136,0.5)]")} />
            <span className="text-[10px] font-medium tracking-tight">
              {item.name.split(" ")[0]}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
