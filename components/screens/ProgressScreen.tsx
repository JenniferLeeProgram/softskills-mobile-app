import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, Award, Target } from "lucide-react";

interface ProgressScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  progressData: {
    totalLessonsCompleted: number;
    totalLessons: number;
    currentStreak: number;
    skillProgress: Array<{
      name: string;
      progress: number;
      color: string;
    }>;
    weeklyActivity: Array<{
      day: string;
      minutes: number;
    }>;
    recommendedLesson: {
      title: string;
      skill: string;
    };
  };
}

export function ProgressScreen({ onNavigate, progressData }: ProgressScreenProps) {
  const overallProgress = Math.round(
    (progressData.totalLessonsCompleted / progressData.totalLessons) * 100
  );

  return (
    <div className="pb-20 md:pb-8">
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 px-4 py-8 md:px-6 md:py-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="mb-2">Your Progress</h2>
          <p className="text-muted-foreground">
            Track your learning journey and celebrate your achievements
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 md:px-6 md:py-8 space-y-6">
        {/* Stats Overview */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="p-5">
            <Award className="w-8 h-8 text-blue-600 mb-3" />
            <div className="text-2xl font-medium mb-1">
              {progressData.totalLessonsCompleted}
            </div>
            <p className="text-sm text-muted-foreground">Lessons Completed</p>
          </Card>

          <Card className="p-5">
            <Target className="w-8 h-8 text-green-600 mb-3" />
            <div className="text-2xl font-medium mb-1">{overallProgress}%</div>
            <p className="text-sm text-muted-foreground">Overall Progress</p>
          </Card>

          <Card className="p-5">
            <TrendingUp className="w-8 h-8 text-purple-600 mb-3" />
            <div className="text-2xl font-medium mb-1">
              {progressData.currentStreak} days
            </div>
            <p className="text-sm text-muted-foreground">Current Streak</p>
          </Card>
        </div>

        {/* Weekly Activity Chart */}
        <Card className="p-6">
          <h3 className="mb-4">Learning Activity This Week</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={progressData.weeklyActivity}>
              <defs>
                <linearGradient id="colorMinutes" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="day"
                stroke="#6b7280"
                style={{ fontSize: "12px" }}
              />
              <YAxis stroke="#6b7280" style={{ fontSize: "12px" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
              />
              <Area
                type="monotone"
                dataKey="minutes"
                stroke="#3b82f6"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorMinutes)"
              />
            </AreaChart>
          </ResponsiveContainer>
          <p className="text-sm text-muted-foreground mt-4 text-center">
            Total learning time this week:{" "}
            {progressData.weeklyActivity.reduce((sum, day) => sum + day.minutes, 0)}{" "}
            minutes
          </p>
        </Card>

        {/* Skill Progress Breakdown */}
        <Card className="p-6">
          <h3 className="mb-5">Skills Progress</h3>
          <div className="space-y-5">
            {progressData.skillProgress.map((skill) => (
              <div key={skill.name}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{skill.name}</span>
                  <span className="text-sm text-muted-foreground">
                    {skill.progress}%
                  </span>
                </div>
                <Progress value={skill.progress} className="h-2" />
              </div>
            ))}
          </div>
        </Card>

        {/* Recommended Next Lesson */}
        <Card className="p-6 bg-gradient-to-br from-blue-50 to-purple-50">
          <h3 className="mb-3">Recommended Next Step</h3>
          <p className="text-muted-foreground mb-4">
            Continue building your {progressData.recommendedLesson.skill} skills
          </p>
          <Button
            className="w-full md:w-auto"
            onClick={() =>
              onNavigate("skill-detail", {
                skill: progressData.recommendedLesson.skill,
              })
            }
          >
            Start {progressData.recommendedLesson.title}
          </Button>
        </Card>
      </div>
    </div>
  );
}
