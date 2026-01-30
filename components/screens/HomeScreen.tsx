import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { SkillProgressRing } from "../SkillProgressRing";
import { CoachMessage } from "../CoachMessage";
import { ArrowRight, Play } from "lucide-react";

interface HomeScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  userData: {
    name: string;
    currentLesson: {
      title: string;
      skill: string;
      progress: number;
    };
    skills: Array<{
      name: string;
      progress: number;
      color: string;
    }>;
  };
}

export function HomeScreen({ onNavigate, userData }: HomeScreenProps) {
  return (
    <div className="pb-20 md:pb-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 px-4 py-8 md:px-6 md:py-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="mb-2">Welcome back, {userData.name}</h2>
          <p className="text-muted-foreground mb-6">
            Build essential workplace skills through practical scenarios
          </p>
          
          {/* Continue Learning Card */}
          <Card className="p-5 bg-white shadow-md">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Continue learning</p>
                <h3 className="mb-1">{userData.currentLesson.title}</h3>
                <p className="text-sm text-muted-foreground">{userData.currentLesson.skill}</p>
              </div>
              <div className="text-right">
                <span className="text-sm text-muted-foreground">
                  {userData.currentLesson.progress}% complete
                </span>
              </div>
            </div>
            <Button 
              className="w-full" 
              onClick={() => onNavigate("lesson-entry")}
            >
              <Play className="w-4 h-4 mr-2" />
              Continue Lesson
            </Button>
          </Card>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 md:px-6 md:py-8 space-y-6">
        {/* Skill Progress */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3>Your Progress</h3>
            <Button 
              variant="ghost" 
              className="text-sm"
              onClick={() => onNavigate("skills")}
            >
              View all
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <div className="grid grid-cols-4 gap-4 md:gap-6">
            {userData.skills.map((skill) => (
              <SkillProgressRing
                key={skill.name}
                skill={skill.name}
                progress={skill.progress}
                color={skill.color}
              />
            ))}
          </div>
        </div>

        {/* Daily Recommendation */}
        <Card className="p-5">
          <h4 className="mb-3">Today's Recommendation</h4>
          <p className="text-sm text-muted-foreground mb-4">
            Based on your progress, we recommend starting with Active Listening to strengthen your Communication skills.
          </p>
          <Button 
            variant="outline" 
            className="w-full"
            onClick={() => onNavigate("skill-detail", { skill: "Communication" })}
          >
            Start Recommended Lesson
          </Button>
        </Card>

        {/* Coach Message */}
        <CoachMessage
          message="Consistency is key to skill development. Try to complete at least one lesson per day to maintain your learning momentum."
          variant="info"
        />
      </div>
    </div>
  );
}
