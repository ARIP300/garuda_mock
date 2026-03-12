"use client";

import React from "react";
import { GlassCard } from "@/components/ui/glass-card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { mockLoadSchedules } from "@/lib/mock";

export function LoadScheduleTable() {
  return (
    <GlassCard className="flex flex-col h-full lg:col-span-2 overflow-hidden">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold font-sans">Automated Load Schedule</h2>
          <p className="text-sm text-muted-foreground">Upcoming AI-driven actions</p>
        </div>
      </div>

      <div className="flex-grow overflow-auto scrollbar-thin scrollbar-thumb-white/10">
        <Table>
          <TableHeader>
            <TableRow className="border-white/10 hover:bg-transparent">
              <TableHead className="font-mono text-muted-foreground">Building</TableHead>
              <TableHead className="font-mono text-muted-foreground">Current Load</TableHead>
              <TableHead className="font-mono text-muted-foreground hidden sm:table-cell">Action</TableHead>
              <TableHead className="font-mono text-muted-foreground text-right w-[80px]">Time</TableHead>
              <TableHead className="font-mono text-muted-foreground text-center w-[100px]">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockLoadSchedules.map((item) => (
              <TableRow key={item.id} className="border-white/5 hover:bg-white/5 transition-colors group">
                <TableCell className="font-medium font-sans py-4">{item.building_name}</TableCell>
                <TableCell className="font-mono text-sm py-4">{item.current_kw} kW</TableCell>
                <TableCell className="font-sans text-muted-foreground hidden sm:table-cell py-4">{item.action}</TableCell>
                <TableCell className="font-mono text-right py-4">{item.scheduled_time}</TableCell>
                <TableCell className="text-center py-4">
                  <Badge
                    variant="outline"
                    className={`capitalize
                      ${item.status === 'pending' ? 'text-warning bg-warning/10 border-warning/20' : ''}
                      ${item.status === 'active' ? 'text-primary bg-primary/10 border-primary/20 animate-pulse' : ''}
                      ${item.status === 'completed' ? 'text-muted-foreground bg-white/5 border-white/10' : ''}
                      ${item.status === 'failed' ? 'text-destructive bg-destructive/10 border-destructive/20' : ''}
                    `}
                  >
                    {item.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </GlassCard>
  );
}
