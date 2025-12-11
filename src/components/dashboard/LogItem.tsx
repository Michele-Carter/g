import { Dumbbell, HeartPulse, Pill, Salad } from "lucide-react";
import type { ActivityLog } from "@/lib/types";
import { format, formatDistanceToNow } from "date-fns";
import { Badge } from "../ui/badge";

const iconMap = {
  medication: <Pill className="h-5 w-5" />,
  symptom: <HeartPulse className="h-5 w-5" />,
  diet: <Salad className="h-5 w-5" />,
  exercise: <Dumbbell className="h-5 w-5" />,
};

export function LogItem({ log }: { log: ActivityLog }) {
  const renderDetails = () => {
    switch (log.type) {
      case 'medication':
        return <p>{log.medication} - <span className="font-semibold text-primary">{log.dosage}</span></p>;
      case 'symptom':
        return (
          <div className="flex items-center gap-2">
            <p>{log.symptom}</p>
            <Badge variant="secondary">Severity: {log.severity}/5</Badge>
          </div>
        );
      case 'diet':
        return <p>{log.meal}</p>;
      case 'exercise':
        return <p>{log.activity} - <span className="font-semibold text-primary">{log.duration} mins</span></p>;
    }
  };

  return (
    <div className="flex items-start gap-4">
      <div className="bg-secondary p-2 rounded-full">
        {iconMap[log.type]}
      </div>
      <div className="grid gap-1">
        <div className="font-medium">{renderDetails()}</div>
        <div className="text-xs text-muted-foreground" title={format(log.date, "PPP p")}>
          {formatDistanceToNow(log.date, { addSuffix: true })}
        </div>
      </div>
    </div>
  );
}
