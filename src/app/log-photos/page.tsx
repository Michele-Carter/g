'use client';
import { LogForm } from '@/components/log-form/LogForm';
import { withAuth } from '@/components/withAuth';

function LogPhotosPage() {
  return <LogForm logType="photos" />;
}

export default withAuth(LogPhotosPage);
