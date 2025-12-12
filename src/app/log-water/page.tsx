'use client';
import { LogForm } from '@/components/log-form/LogForm';
import { WaterLogHistory } from '@/components/log-history/WaterLogHistory';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GlassWater } from 'lucide-react';
import { WaterIntakeProgress } from '@/components/WaterIntakeProgress';
import { withAuth } from '@/components/withAuth';

function LogWaterPage() {
  return (
    <div className="space-y-6">
      <WaterIntakeProgress />
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GlassWater className="h-6 w-6 text-primary" />
            Add New Water Log
          </CardTitle>
        </CardHeader>
        <CardContent>
          <LogForm logType="water" />
        </CardContent>
      </Card>
      <WaterLogHistory />
    </div>
  );
}

export default withAuth(LogWaterPage);
