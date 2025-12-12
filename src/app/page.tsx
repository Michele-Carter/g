'use client';

import { WeightLossChart } from '@/components/weight-loss-chart';
import { TotalWeightLost, TotalShots } from '@/components/dashboard-widgets';
import { withAuth } from '@/components/withAuth';

function HomePage() {
  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
      <WeightLossChart />
      <div className="grid gap-6 md:grid-cols-2">
        <TotalWeightLost />
        <TotalShots />
      </div>
    </div>
  );
}

export default withAuth(HomePage);
