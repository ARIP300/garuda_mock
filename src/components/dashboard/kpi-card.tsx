"use client";

import React, { useEffect, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface KPICardProps {
  title: string;
  value: number;
  unit?: string;
  trend?: number; // percentage change
  trendLabel?: string;
  icon?: React.ReactNode;
  className?: string;
  accentColor?: "primary" | "warning" | "danger" | "info";
  prefix?: string;
}

const colorMap = {
  primary: "text-primary",
  warning: "text-warning",
  danger: "text-destructive",
  info: "text-chart-2",
};

const borderMap = {
  primary: "border-primary/50",
  warning: "border-warning/50",
  danger: "border-destructive/50",
  info: "border-chart-2/50",
};

export function KPICard({
  title,
  value,
  unit = "",
  trend,
  trendLabel = "vs last hour",
  icon,
  className,
  accentColor = "primary",
  prefix = "",
}: KPICardProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const springValue = useSpring(0, {
    bounce: 0,
    duration: 1500,
  });

  useEffect(() => {
    springValue.set(value);
  }, [value, springValue]);

  const displayValue = useTransform(springValue, (current) => {
    return current.toFixed(1);
  });

  return (
    <GlassCard
      className={cn(
        "relative overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-lg",
        `border-b-4 ${borderMap[accentColor]}`,
        className
      )}
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-sm font-medium text-muted-foreground font-sans">
          {title}
        </h3>
        {icon && (
          <div className={cn("p-2 rounded-lg bg-white/5", colorMap[accentColor])}>
            {icon}
          </div>
        )}
      </div>

      <div className="flex items-baseline space-x-1 font-mono tracking-tight">
        {prefix && <span className="text-2xl font-bold">{prefix}</span>}
        <motion.span className="text-4xl font-bold">
          {isClient ? displayValue : value.toFixed(1)}
        </motion.span>
        {unit && (
          <span className="text-lg text-muted-foreground ml-1">{unit}</span>
        )}
      </div>

      {trend !== undefined && (
        <div className="mt-4 flex items-center text-xs font-sans">
          <span
            className={cn(
              "flex items-center font-medium mr-2 px-1.5 py-0.5 rounded-full bg-white/5",
              trend > 0
                ? "text-primary"
                : trend < 0
                  ? "text-destructive"
                  : "text-muted-foreground"
            )}
          >
            {trend > 0 ? (
              <TrendingUp className="w-3 h-3 mr-1" />
            ) : trend < 0 ? (
              <TrendingDown className="w-3 h-3 mr-1" />
            ) : (
              <Minus className="w-3 h-3 mr-1" />
            )}
            {Math.abs(trend)}%
          </span>
          <span className="text-muted-foreground">{trendLabel}</span>
        </div>
      )}
    </GlassCard>
  );
}
