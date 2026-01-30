import { Coins } from "lucide-react";
import { Progress } from "./ui/progress";

interface TopBarProps {
  coins: number;
  level: number;
  progressToNextLevel: number;
}

export function TopBar({ coins, level, progressToNextLevel }: TopBarProps) {
  return (
    <div className="bg-white border-b border-border px-4 py-3 md:px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <h1 className="text-lg">SoftSkills</h1>
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end gap-1">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Level {level}</span>
              <div className="flex items-center gap-1.5 bg-amber-50 text-amber-900 px-3 py-1.5 rounded-full">
                <Coins className="w-4 h-4 text-amber-600" />
                <span className="font-medium">{coins}</span>
              </div>
            </div>
            <Progress value={progressToNextLevel} className="w-32 h-1.5" />
          </div>
        </div>
      </div>
    </div>
  );
}
