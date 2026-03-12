"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { KPICard } from "@/components/dashboard/kpi-card";
import { EnergyFlowChart } from "@/components/dashboard/energy-flow-chart";
import { SourceStatusList } from "@/components/dashboard/source-status-list";
import { AIRecommendationCard } from "@/components/dashboard/ai-recommendation-card";
import { LoadScheduleTable } from "@/components/dashboard/load-schedule-table";
import { useEnergyData } from "@/contexts/EnergyContext";
import { Sun, Zap, Battery, Leaf } from "lucide-react";
import { motion } from "framer-motion";

export default function DashboardPage() {
  const { kpis } = useEnergyData();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1 
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <DashboardLayout>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        {/* KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div variants={itemVariants}>
            <KPICard
              title="Solar Generation"
              value={kpis.solarGen}
              unit="kWh"
              trend={4.2}
              icon={<Sun className="w-5 h-5" />}
              accentColor="primary"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <KPICard
              title="Grid Usage"
              value={kpis.gridUsage}
              unit="kWh"
              trend={-12.5}
              icon={<Zap className="w-5 h-5" />}
              accentColor="danger"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <KPICard
              title="Battery Level"
              value={kpis.batteryLevel}
              unit="%"
              icon={<Battery className="w-5 h-5" />}
              accentColor="warning"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <KPICard
              title="Carbon Saved"
              value={kpis.carbonSaved}
              unit="kg CO₂"
              trend={2.4}
              icon={<Leaf className="w-5 h-5" />}
              accentColor="info"
            />
          </motion.div>
        </div>

        {/* Charts & Status Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <EnergyFlowChart />
          </motion.div>
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <SourceStatusList />
          </motion.div>
        </div>

        {/* AI & Scheduling Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <AIRecommendationCard />
          </motion.div>
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <LoadScheduleTable />
          </motion.div>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
