'use client';
import { LogForm } from '@/components/log-form/LogForm';
import { MeasurementSummaryWidgets } from '@/components/MeasurementSummaryWidgets';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PersonStanding } from 'lucide-react';
import { withAuth } from '@/components/withAuth';

function LogMeasurementsPage() {
  return (
    <div className="space-y-6">-
      <MeasurementSummaryWidgets />
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PersonStanding className="h-6 w-6 text-primary" />
            Log New Measurements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <LogForm logType="measurements" />
        </CardContent>
      </Card>
    </div>
  );
}

export default withAuth(LogMeasurementsPage);
