'use client';
import { LogForm } from '@/components/log-form/LogForm';
import { ProteinLogHistory } from '@/components/log-history/ProteinLogHistory';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Beef } from 'lucide-react';
import { ProteinIntakeProgress } from '@/components/ProteinIntakeProgress';
import { withAuth } from '@/components/withAuth';

function LogProteinPage() {
  return (
    <div className="space-y-6">
      <ProteinIntakeProgress />
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Beef className="h-6 w-6 text-primary" />
            Add New Protein Log
          </CardTitle>
        </CardHeader>
        <CardContent>
          <LogForm logType="protein" />
        </CardContent>
      </Card>
      <ProteinLogHistory />
    </div>
  );
}

export default withAuth(LogProteinPage);
