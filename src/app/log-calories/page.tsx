'use client';
import { LogForm } from '@/components/log-form/LogForm';
import { withAuth } from '@/components/withAuth';

function LogCaloriesPage() {
  return <LogForm logType="calories" />;
}

export default withAuth(LogCaloriesPage);
