import { useState, useEffect } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { motion } from "motion/react";
import { Trophy, Coins, TrendingUp, ArrowRight } from "lucide-react";

interface CompletionScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  completionData: {
    lessonTitle: string;
    skill: string;
    coinsEarned: number;
    newSkillProgress: number;
    practicalTip: string;
  };
}

export function CompletionScreen({ onNavigate, completionData }: CompletionScreenProps) {
  const [coinsAnimated, setCoinsAnimated] = useState(0);

  useEffect(() => {
    // Animate coins
    const interval = setInterval(() => {
      setCoinsAnimated((prev) => {
        if (prev >= completionData.coinsEarned) {
          clearInterval(interval);
          return completionData.coinsEarned;
        }
        return prev + 5;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [completionData.coinsEarned]);

  return (
    <div className="pb-20 md:pb-8 min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <div className="max-w-2xl mx-auto px-4 py-6 md:px-6 md:py-8">
        {/* Progress indicator */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-1.5 bg-primary rounded-full flex-1" />
            <div className="h-1.5 bg-primary rounded-full flex-1" />
            <div className="h-1.5 bg-primary rounded-full flex-1" />
          </div>
          <p className="text-xs text-muted-foreground">Step 3 of 3 - Complete!</p>
        </div>

        <Card className="p-8 md:p-10 bg-white shadow-lg text-center">
          {/* Trophy Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="mb-6"
          >
            <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center">
              <Trophy className="w-10 h-10 text-green-600" />
            </div>
          </motion.div>

          {/* Congratulations */}
          <h2 className="mb-3">Lesson Complete!</h2>
          <p className="text-muted-foreground mb-8">
            You've successfully completed <strong>{completionData.lessonTitle}</strong>
          </p>

          {/* Rewards */}
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            {/* Coins Earned */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="p-5 bg-amber-50 border-amber-200">
                <Coins className="w-8 h-8 text-amber-600 mx-auto mb-2" />
                <div className="text-3xl font-medium text-amber-900 mb-1">
                  +{coinsAnimated}
                </div>
                <p className="text-sm text-amber-700">Coins Earned</p>
              </Card>
            </motion.div>

            {/* Skill Progress */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="p-5 bg-blue-50 border-blue-200">
                <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <div className="text-3xl font-medium text-blue-900 mb-1">
                  {completionData.newSkillProgress}%
                </div>
                <p className="text-sm text-blue-700">{completionData.skill} Progress</p>
              </Card>
            </motion.div>
          </div>

          {/* Practical Tip */}
          <div className="text-left mb-8">
            <div className="p-5 bg-purple-50 rounded-lg border border-purple-200">
              <h4 className="mb-2 text-purple-900">Apply this skill at work</h4>
              <p className="text-sm text-purple-700 leading-relaxed">
                {completionData.practicalTip}
              </p>
            </div>
          </div>

          {/* CTAs */}
          <div className="space-y-3">
            <Button
              size="lg"
              className="w-full"
              onClick={() => onNavigate("skills")}
            >
              Continue Learning
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full"
              onClick={() => onNavigate("home")}
            >
              Back to Home
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
