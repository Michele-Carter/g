'use client';
import { LogForm } from '@/components/log-form/LogForm';
import { ShotLogHistory } from '@/components/log-history/ShotLogHistory';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Syringe } from 'lucide-react';
import { ShotDoseSummary } from '@/components/ShotDoseSummary';

export default function LogShotsPage() {
  return (
    <div className="space-y-6">
      <ShotDoseSummary />
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Syringe className="h-6 w-6" />
            Log New Shot Entry
          </CardTitle>
        </CardHeader>
        <CardContent>
          <LogForm logType="shots" />
        </CardContent>
      </Card>
      <ShotLogHistory />
    </div>
  );
}
