import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { ArrowLeft, Clock, Target, Play } from "lucide-react";

interface LessonEntryScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  onBack: () => void;
  lessonData: {
    title: string;
    skill: string;
    duration: string;
    goal: string;
    objectives: string[];
  };
}

export function LessonEntryScreen({ onNavigate, onBack, lessonData }: LessonEntryScreenProps) {
  return (
    <div className="pb-20 md:pb-8 min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-2xl mx-auto px-4 py-6 md:px-6 md:py-8">
        <Button variant="ghost" className="mb-4 -ml-2" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <Card className="p-6 md:p-8 bg-white shadow-lg">
          {/* Header */}
          <div className="mb-6">
            <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm mb-3">
              {lessonData.skill}
            </div>
            <h2 className="mb-3">{lessonData.title}</h2>
            <div className="flex items-center gap-4 text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                <span className="text-sm">{lessonData.duration}</span>
              </div>
            </div>
          </div>

          {/* Goal */}
          <div className="mb-6">
            <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
              <Target className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="mb-1">Lesson Goal</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {lessonData.goal}
                </p>
              </div>
            </div>
          </div>

          {/* What You'll Learn */}
          <div className="mb-8">
            <h4 className="mb-3">What You'll Learn</h4>
            <ul className="space-y-2">
              {lessonData.objectives.map((objective, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground leading-relaxed">
                    {objective}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <Button
            size="lg"
            className="w-full"
            onClick={() => onNavigate("interactive-scenario")}
          >
            <Play className="w-5 h-5 mr-2" />
            Start Lesson
          </Button>
        </Card>
      </div>
    </div>
  );
}
