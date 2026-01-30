interface SkillProgressRingProps {
  skill: string;
  progress: number;
  color: string;
  size?: "sm" | "md" | "lg";
}

export function SkillProgressRing({ skill, progress, color, size = "md" }: SkillProgressRingProps) {
  const sizes = {
    sm: { container: "w-16 h-16", text: "text-xs", subtext: "text-[10px]" },
    md: { container: "w-20 h-20", text: "text-sm", subtext: "text-xs" },
    lg: { container: "w-24 h-24", text: "text-base", subtext: "text-sm" },
  };

  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className={`relative ${sizes[size].container}`}>
        <svg className="w-full h-full -rotate-90">
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            className="fill-none stroke-muted"
            strokeWidth="4"
          />
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            className="fill-none transition-all duration-500"
            stroke={color}
            strokeWidth="4"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`font-medium ${sizes[size].text}`}>{progress}%</span>
        </div>
      </div>
      <span className={`text-center text-muted-foreground ${sizes[size].subtext} max-w-[80px] leading-tight`}>
        {skill}
      </span>
    </div>
  );
}
