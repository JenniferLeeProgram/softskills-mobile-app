import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { MessageSquare, Send } from "lucide-react";

interface CommunityScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  communityData: {
    reflections: Array<{
      id: string;
      user: string;
      initials: string;
      lesson: string;
      reflection: string;
      timeAgo: string;
    }>;
    prompts: string[];
  };
}

export function CommunityScreen({ onNavigate, communityData }: CommunityScreenProps) {
  const [reflectionText, setReflectionText] = useState("");
  const [selectedPrompt, setSelectedPrompt] = useState<string | null>(null);

  const handleSubmit = () => {
    if (reflectionText.trim()) {
      // In a real app, this would save to backend
      setReflectionText("");
      setSelectedPrompt(null);
    }
  };

  const handlePromptClick = (prompt: string) => {
    setSelectedPrompt(prompt);
    setReflectionText(prompt + " ");
  };

  return (
    <div className="pb-20 md:pb-8">
      <div className="bg-gradient-to-br from-purple-50 to-blue-50 px-4 py-8 md:px-6 md:py-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="mb-2">Community Reflections</h2>
          <p className="text-muted-foreground">
            Share your insights and learn from peers across the organization
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 md:px-6 md:py-8 space-y-6">
        {/* Post Reflection Card */}
        <Card className="p-6">
          <h3 className="mb-4">Share Your Reflection</h3>

          {/* Reflection Prompts */}
          <div className="mb-4">
            <p className="text-sm text-muted-foreground mb-3">
              Need inspiration? Try one of these prompts:
            </p>
            <div className="flex flex-wrap gap-2">
              {communityData.prompts.map((prompt, index) => (
                <button
                  key={index}
                  onClick={() => handlePromptClick(prompt)}
                  className="text-xs px-3 py-1.5 bg-purple-100 text-purple-700 rounded-full hover:bg-purple-200 transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <Textarea
            placeholder="Share what you learned, how you'll apply it, or a challenge you're facing..."
            value={reflectionText}
            onChange={(e) => setReflectionText(e.target.value)}
            rows={4}
            className="mb-4 resize-none"
          />

          <Button
            onClick={handleSubmit}
            disabled={!reflectionText.trim()}
            className="w-full md:w-auto"
          >
            <Send className="w-4 h-4 mr-2" />
            Post Reflection
          </Button>
        </Card>

        {/* Community Feed */}
        <div>
          <h3 className="mb-4">Recent Reflections</h3>
          <div className="space-y-4">
            {communityData.reflections.map((reflection) => (
              <Card key={reflection.id} className="p-5">
                <div className="flex gap-4">
                  <Avatar className="w-10 h-10 flex-shrink-0">
                    <AvatarFallback className="bg-blue-100 text-blue-700">
                      {reflection.initials}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="text-sm">{reflection.user}</h4>
                        <p className="text-xs text-muted-foreground">
                          {reflection.lesson} · {reflection.timeAgo}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {reflection.reflection}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Community Guidelines */}
        <Card className="p-5 bg-blue-50 border-blue-200">
          <div className="flex gap-3">
            <MessageSquare className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="mb-1 text-blue-900">Community Guidelines</h4>
              <p className="text-sm text-blue-700 leading-relaxed">
                Keep reflections professional and constructive. Share insights that
                could help others grow. Respect privacy and confidentiality.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
