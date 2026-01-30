import { Clock, CheckCircle2, Lock } from "lucide-react";
import { Card } from "./ui/card";

interface LessonCardProps {
  title: string;
  duration: string;
  status: "locked" | "available" | "in-progress" | "completed";
  onClick?: () => void;
}

export function LessonCard({ title, duration, status, onClick }: LessonCardProps) {
  const isClickable = status !== "locked";

  return (
    <Card
      className={`p-4 ${
        isClickable ? "cursor-pointer hover:shadow-md transition-shadow" : "opacity-60"
      }`}
      onClick={isClickable ? onClick : undefined}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <h4 className="mb-1">{title}</h4>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Clock className="w-3.5 h-3.5" />
            <span className="text-sm">{duration}</span>
          </div>
        </div>
        <div>
          {status === "locked" && <Lock className="w-5 h-5 text-muted-foreground" />}
          {status === "completed" && <CheckCircle2 className="w-5 h-5 text-green-600" />}
          {(status === "available" || status === "in-progress") && (
            <div className="w-5 h-5 rounded-full border-2 border-primary" />
          )}
        </div>
      </div>
    </Card>
  );
}
