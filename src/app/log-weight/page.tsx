'use client';
import { LogForm } from '@/components/log-form/LogForm';
import { WeightLogHistory } from '@/components/log-history/WeightLogHistory';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Scale } from 'lucide-react';
import { WeightSummaryWidgets } from '@/components/WeightSummaryWidgets';
import { withAuth } from '@/components/withAuth';

function LogWeightPage() {
  return (
    <div className="space-y-6">
      <WeightSummaryWidgets />
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Scale className="h-6 w-6 text-primary" />
            Log New Weight Entry
          </CardTitle>
        </CardHeader>
        <CardContent>
          <LogForm logType="weight" />
        </CardContent>
      </Card>
      <WeightLogHistory />
    </div>
  );
}

export default withAuth(LogWeightPage);
