import { Card } from "../ui/card";
import { Progress } from "../ui/progress";
import { MessageCircle, Users, Lightbulb, Brain } from "lucide-react";

interface SkillsOverviewScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  skills: Array<{
    id: string;
    name: string;
    description: string;
    progress: number;
    lessonsCompleted: number;
    totalLessons: number;
    icon: string;
    color: string;
  }>;
}

export function SkillsOverviewScreen({ onNavigate, skills }: SkillsOverviewScreenProps) {
  const iconMap: { [key: string]: any } = {
    MessageCircle,
    Users,
    Lightbulb,
    Brain,
  };

  return (
    <div className="pb-20 md:pb-8">
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 px-4 py-8 md:px-6 md:py-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="mb-2">Your Skills</h2>
          <p className="text-muted-foreground">
            Track your progress across four essential workplace competencies
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 md:px-6 md:py-8">
        <div className="grid gap-4 md:grid-cols-2">
          {skills.map((skill) => {
            const Icon = iconMap[skill.icon];
            return (
              <Card
                key={skill.id}
                className="p-5 cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => onNavigate("skill-detail", { skill: skill.name })}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${skill.color}15` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: skill.color }} />
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-1">{skill.name}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {skill.description}
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium">{skill.progress}%</span>
                  </div>
                  <Progress value={skill.progress} className="h-2" />
                  <p className="text-xs text-muted-foreground">
                    {skill.lessonsCompleted} of {skill.totalLessons} lessons completed
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
