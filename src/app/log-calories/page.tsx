'use client';
import { LogForm } from '@/components/log-form/LogForm';
import { withAuth } from '@/components/withAuth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Flame } from 'lucide-react';
import { CalorieIntakeProgress } from '@/components/CalorieIntakeProgress';
import { CalorieLogHistory } from '@/components/log-history/CalorieLogHistory';

function LogCaloriesPage() {
  return (
    <div className="space-y-6">
      <CalorieIntakeProgress />
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Flame className="h-6 w-6 text-primary" />
            Add New Calorie Log
          </CardTitle>
        </CardHeader>
        <CardContent>
          <LogForm logType="calories" />
        </CardContent>
      </Card>
      <CalorieLogHistory />
    </div>
  );
}

export default withAuth(LogCaloriesPage);
