import React from 'react';

interface BiasGaugeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
}

export const BiasGauge: React.FC<BiasGaugeProps> = ({ score, size = 'md' }) => {
  const sizeMap = {
    sm: { width: 120, height: 120, strokeWidth: 8, fontSize: 'text-lg' },
    md: { width: 180, height: 180, strokeWidth: 12, fontSize: 'text-2xl' },
    lg: { width: 240, height: 240, strokeWidth: 16, fontSize: 'text-3xl' },
  };

  const { width, height, strokeWidth, fontSize } = sizeMap[size];
  const radius = (width - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const getScoreColor = (score: number) => {
    if (score <= 30) return 'stroke-success';
    if (score <= 60) return 'stroke-warning';
    return 'stroke-destructive';
  };

  const getScoreGlow = (score: number) => {
    if (score <= 30) return 'drop-shadow-[0_0_10px_hsl(142_71%_45%)]';
    if (score <= 60) return 'drop-shadow-[0_0_10px_hsl(38_92%_50%)]';
    return 'drop-shadow-[0_0_10px_hsl(0_84%_60%)]';
  };

  return (
    <div className="relative flex items-center justify-center">
      <svg width={width} height={height} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={width / 2}
          cy={height / 2}
          r={radius}
          stroke="hsl(var(--muted))"
          strokeWidth={strokeWidth}
          fill="none"
          opacity={0.3}
        />
        {/* Progress circle */}
        <circle
          cx={width / 2}
          cy={height / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={`${getScoreColor(score)} ${getScoreGlow(score)} transition-all duration-1000 ease-out`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`font-bold ${fontSize} text-foreground`}>
          {Math.round(score)}
        </span>
        <span className="text-xs text-muted-foreground font-medium">
          BIAS SCORE
        </span>
      </div>
    </div>
  );
};