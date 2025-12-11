"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { ActivityLog } from "@/lib/types";
import { LogItem } from "./LogItem";
import { Activity } from "lucide-react";

type RecentActivityProps = {
  logs: ActivityLog[];
};

export function RecentActivity({ logs }: RecentActivityProps) {
  const sortedLogs = logs
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .slice(0, 7);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="text-primary"/>
          Recent Activity
        </CardTitle>
        <CardDescription>Your last 7 logged entries.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        {sortedLogs.length > 0 ? (
          sortedLogs.map((log) => <LogItem key={log.id} log={log} />)
        ) : (
          <p className="text-sm text-muted-foreground">No activities logged yet.</p>
        )}
      </CardContent>
    </Card>
  );
}
