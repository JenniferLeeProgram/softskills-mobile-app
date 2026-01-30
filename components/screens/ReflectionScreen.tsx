import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { CoachMessage } from "../CoachMessage";
import { CheckCircle2 } from "lucide-react";

interface ReflectionScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  reflectionData: {
    questions: Array<{
      id: string;
      question: string;
      type: "mcq" | "text";
      options?: string[];
    }>;
    coachFeedback: string;
  };
}

export function ReflectionScreen({ onNavigate, reflectionData }: ReflectionScreenProps) {
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const handleMCQChange = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleTextChange = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const isComplete = reflectionData.questions.every((q) => answers[q.id]);

  const handleSubmit = () => {
    if (isComplete) {
      setSubmitted(true);
    }
  };

  const handleContinue = () => {
    onNavigate("completion");
  };

  return (
    <div className="pb-20 md:pb-8 min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-3xl mx-auto px-4 py-6 md:px-6 md:py-8">
        {/* Progress indicator */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-1.5 bg-primary rounded-full flex-1" />
            <div className="h-1.5 bg-primary rounded-full flex-1" />
            <div className="h-1.5 bg-muted rounded-full flex-1" />
          </div>
          <p className="text-xs text-muted-foreground">Step 2 of 3</p>
        </div>

        <Card className="p-6 md:p-8 bg-white shadow-lg">
          <div className="mb-6">
            <h2 className="mb-2">Reflect on Your Learning</h2>
            <p className="text-muted-foreground">
              Take a moment to think about what you've learned and how you'll apply it.
            </p>
          </div>

          <div className="space-y-6 mb-6">
            {reflectionData.questions.map((question, index) => (
              <div key={question.id}>
                <label className="block mb-3">
                  <span className="text-sm font-medium">
                    {index + 1}. {question.question}
                  </span>
                </label>

                {question.type === "mcq" && question.options && (
                  <div className="space-y-2">
                    {question.options.map((option, optIndex) => (
                      <label
                        key={optIndex}
                        className={`flex items-start gap-3 p-3 rounded-lg border-2 transition-all cursor-pointer ${
                          answers[question.id] === option
                            ? "border-primary bg-blue-50"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        <input
                          type="radio"
                          name={question.id}
                          value={option}
                          checked={answers[question.id] === option}
                          onChange={(e) => handleMCQChange(question.id, e.target.value)}
                          className="mt-1"
                        />
                        <span className="text-sm">{option}</span>
                      </label>
                    ))}
                  </div>
                )}

                {question.type === "text" && (
                  <Textarea
                    placeholder="Share your thoughts..."
                    value={answers[question.id] || ""}
                    onChange={(e) => handleTextChange(question.id, e.target.value)}
                    rows={4}
                    className="resize-none"
                  />
                )}
              </div>
            ))}
          </div>

          {submitted && (
            <div className="mb-6">
              <CoachMessage message={reflectionData.coachFeedback} variant="success" />
            </div>
          )}

          {!submitted ? (
            <Button
              size="lg"
              className="w-full"
              onClick={handleSubmit}
              disabled={!isComplete}
            >
              <CheckCircle2 className="w-5 h-5 mr-2" />
              Submit Reflection
            </Button>
          ) : (
            <Button size="lg" className="w-full" onClick={handleContinue}>
              Continue to Results
            </Button>
          )}
        </Card>
      </div>
    </div>
  );
}
