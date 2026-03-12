"use client";

import React, { useState, useEffect } from "react";
import { Sidebar, MobileNav } from "./sidebar";
import { Bell, Search, CloudLightning } from "lucide-react";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }));
      setDate(now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }));
    };

    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <Sidebar />

      <div className="flex-1 md:pl-64 flex flex-col min-h-screen relative overflow-hidden">
        {/* Top Header */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between px-6 lg:px-10 bg-background/80 backdrop-blur-md border-b border-white/5">
          <div className="flex items-center space-x-4">
            <h2 className="text-lg font-semibold hidden sm:block tracking-tight">Campus Energy Intelligence</h2>
            {/* Mobile Logo */}
            <div className="md:hidden flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                <CloudLightning className="w-5 h-5 text-primary" />
              </div>
              <span className="font-bold">GARUDA</span>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <div className="hidden lg:flex items-center px-4 py-2 bg-white/5 rounded-full border border-white/5 text-sm font-mono text-muted-foreground">
              <Search className="w-4 h-4 mr-2" />
              <span className="opacity-50">Search (CMD+K)</span>
            </div>

            <div className="flex items-center space-x-4 font-mono text-sm">
              <div className="text-right hidden sm:block">
                <div className="text-foreground">{time}</div>
                <div className="text-muted-foreground text-xs">{date}</div>
              </div>

              <button className="relative p-2 rounded-full hover:bg-white/10 transition-colors">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full border-2 border-background animate-pulse" />
              </button>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-6 lg:p-10 pb-28 md:pb-10 overflow-y-auto w-full max-w-[1600px] mx-auto">
          {children}
        </main>
      </div>

      <MobileNav />
    </div>
  );
}
