import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { LessonCard } from "../LessonCard";
import { Progress } from "../ui/progress";
import { ArrowLeft, MessageCircle } from "lucide-react";

interface SkillDetailScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  onBack: () => void;
  skillData: {
    name: string;
    description: string;
    progress: number;
    icon: string;
    color: string;
    lessons: Array<{
      id: string;
      title: string;
      duration: string;
      status: "locked" | "available" | "in-progress" | "completed";
    }>;
  };
}

export function SkillDetailScreen({ onNavigate, onBack, skillData }: SkillDetailScreenProps) {
  const iconMap: { [key: string]: any } = {
    MessageCircle,
  };

  const Icon = iconMap[skillData.icon] || MessageCircle;

  return (
    <div className="pb-20 md:pb-8">
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 px-4 py-6 md:px-6 md:py-8 border-b border-border">
        <div className="max-w-4xl mx-auto">
          <Button
            variant="ghost"
            className="mb-4 -ml-2"
            onClick={onBack}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>

          <div className="flex items-start gap-4">
            <div
              className="w-16 h-16 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: `${skillData.color}15` }}
            >
              <Icon className="w-8 h-8" style={{ color: skillData.color }} />
            </div>
            <div className="flex-1">
              <h2 className="mb-2">{skillData.name}</h2>
              <p className="text-muted-foreground mb-4">{skillData.description}</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Overall Progress</span>
                  <span className="font-medium">{skillData.progress}%</span>
                </div>
                <Progress value={skillData.progress} className="h-2" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 md:px-6 md:py-8">
        <h3 className="mb-4">Lessons</h3>
        <div className="space-y-3">
          {skillData.lessons.map((lesson) => (
            <LessonCard
              key={lesson.id}
              title={lesson.title}
              duration={lesson.duration}
              status={lesson.status}
              onClick={() =>
                lesson.status !== "locked" && onNavigate("lesson-entry", { lesson })
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}
