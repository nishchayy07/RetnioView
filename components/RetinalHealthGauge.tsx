"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

interface RetinalHealthGaugeProps {
  score: number;
}

export function RetinalHealthGauge({ score }: RetinalHealthGaugeProps) {
  const data = [
    { name: "score", value: score },
    { name: "remaining", value: 100 - score },
  ];

  const getScoreColor = (s: number) => {
    if (s === 0) return "#e5e7eb";
    if (s >= 80) return "#10b981";
    if (s >= 60) return "#f59e0b";
    return "#ef4444";
  };

  const scoreColor = getScoreColor(score);

  return (
    <div className="relative w-full h-48 flex flex-col items-center justify-end">
      <ResponsiveContainer width="100%" height={192}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="75%"
            startAngle={180}
            endAngle={0}
            innerRadius="70%"
            outerRadius="90%"
            paddingAngle={0}
            dataKey="value"
          >
            <Cell fill={scoreColor} />
            <Cell fill="#f3f4f6" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      {/* Score Display */}
      <div className="absolute bottom-8 flex flex-col items-center">
        <div className={`text-5xl font-bold ${score === 0 ? 'text-gray-300' : 'text-gray-900'}`}>{score === 0 ? '--' : score}</div>
        <div className="text-sm text-gray-500 mt-1">out of 100</div>
      </div>
    </div>
  );
}
