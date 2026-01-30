import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { CoachMessage } from "../CoachMessage";
import { RadioGroup } from "../ui/radio-group";

interface InteractiveScenarioScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  scenarioData: {
    context: string;
    situation: string;
    question: string;
    options: Array<{
      id: string;
      text: string;
      feedback: string;
      isIdeal: boolean;
    }>;
  };
}

export function InteractiveScenarioScreen({
  onNavigate,
  scenarioData,
}: InteractiveScenarioScreenProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const handleSubmit = () => {
    if (selectedOption) {
      setShowFeedback(true);
    }
  };

  const handleContinue = () => {
    onNavigate("reflection");
  };

  const selectedFeedback = scenarioData.options.find(
    (opt) => opt.id === selectedOption
  );

  return (
    <div className="pb-20 md:pb-8 min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-3xl mx-auto px-4 py-6 md:px-6 md:py-8">
        {/* Progress indicator */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-1.5 bg-primary rounded-full flex-1" />
            <div className="h-1.5 bg-muted rounded-full flex-1" />
            <div className="h-1.5 bg-muted rounded-full flex-1" />
          </div>
          <p className="text-xs text-muted-foreground">Step 1 of 3</p>
        </div>

        <Card className="p-6 md:p-8 bg-white shadow-lg mb-6">
          {/* Context */}
          <div className="mb-6">
            <div className="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm mb-4">
              Workplace Scenario
            </div>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
              {scenarioData.context}
            </p>
            <div className="p-4 bg-slate-50 rounded-lg border-l-4 border-slate-400">
              <p className="text-sm leading-relaxed">{scenarioData.situation}</p>
            </div>
          </div>

          {/* Question */}
          <div className="mb-6">
            <h3 className="mb-4">{scenarioData.question}</h3>

            {/* Options */}
            <div className="space-y-3">
              {scenarioData.options.map((option) => (
                <label
                  key={option.id}
                  className={`flex items-start gap-3 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                    selectedOption === option.id
                      ? "border-primary bg-blue-50"
                      : "border-border hover:border-primary/50"
                  } ${showFeedback ? "cursor-not-allowed" : ""}`}
                >
                  <input
                    type="radio"
                    name="scenario-option"
                    value={option.id}
                    checked={selectedOption === option.id}
                    onChange={(e) => !showFeedback && setSelectedOption(e.target.value)}
                    disabled={showFeedback}
                    className="mt-1"
                  />
                  <span className="text-sm leading-relaxed">{option.text}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Coach Feedback */}
          {showFeedback && selectedFeedback && (
            <div className="mb-6">
              <CoachMessage
                message={selectedFeedback.feedback}
                variant={selectedFeedback.isIdeal ? "success" : "default"}
              />
            </div>
          )}

          {/* Action Button */}
          {!showFeedback ? (
            <Button
              size="lg"
              className="w-full"
              onClick={handleSubmit}
              disabled={!selectedOption}
            >
              Submit Answer
            </Button>
          ) : (
            <Button size="lg" className="w-full" onClick={handleContinue}>
              Continue
            </Button>
          )}
        </Card>
      </div>
    </div>
  );
}
