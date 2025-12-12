'use client';

import { WeightLossChart } from '@/components/weight-loss-chart';
import { TotalWeightLost, TotalShots } from '@/components/dashboard-widgets';
import { withAuth } from '@/components/withAuth';
import { ProteinIntakeProgress } from '@/components/ProteinIntakeProgress';
import { WaterIntakeProgress } from '@/components/WaterIntakeProgress';
import { CalorieIntakeProgress } from '@/components/CalorieIntakeProgress';

function HomePage() {
  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-6 h-full">
          <WeightLossChart />
        </div>
        <div className="flex flex-col gap-6 h-full">
          <TotalWeightLost />
          <TotalShots />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ProteinIntakeProgress showAddButton={true} />
        <WaterIntakeProgress showAddButton={true} />
        <CalorieIntakeProgress showAddButton={true} />
      </div>
    </div>
  );
}

export default withAuth(HomePage);
