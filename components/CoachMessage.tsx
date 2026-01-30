import { Lightbulb } from "lucide-react";

interface CoachMessageProps {
  message: string;
  variant?: "default" | "success" | "info";
}

export function CoachMessage({ message, variant = "default" }: CoachMessageProps) {
  const variants = {
    default: "bg-blue-50 border-blue-200 text-blue-900",
    success: "bg-green-50 border-green-200 text-green-900",
    info: "bg-purple-50 border-purple-200 text-purple-900",
  };

  return (
    <div className={`flex gap-3 p-4 rounded-lg border ${variants[variant]}`}>
      <Lightbulb className="w-5 h-5 flex-shrink-0 mt-0.5" />
      <p className="text-sm leading-relaxed">{message}</p>
    </div>
  );
}
