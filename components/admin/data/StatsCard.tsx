import { LucideIcon } from 'lucide-react';

type StatsCardProps = {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendType?: 'up' | 'down' | 'neutral';
  color?: 'orange' | 'green' | 'gold' | 'black';
};

export default function StatsCard({
  title,
  value,
  icon: Icon,
  trend,
  trendType = 'neutral',
  color = 'orange',
}: StatsCardProps) {
  const colorMap = {
    orange: 'border-[#e8520a] text-[#e8520a]',
    green: 'border-[#1b6b3a] text-[#1b6b3a]',
    gold: 'border-[#c8940a] text-[#c8940a]',
    black: 'border-[#0d0d0d] text-[#0d0d0d]',
  };

  const trendColors = {
    up: 'text-[#1b6b3a] bg-[#1b6b3a]/10',
    down: 'text-red-600 bg-red-600/10',
    neutral: 'text-[#5c5c5c] bg-[#5c5c5c]/10',
  };

  return (
    <article className={`bg-white rounded-2xl p-6 border-l-4 ${colorMap[color]} shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-between`}>
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#5c5c5c] font-display">
          {title}
        </p>
        <p className="text-3xl font-black font-display text-[#0d0d0d]">
          {value}
        </p>
        {trend && (
          <div className="flex items-center gap-1.5 mt-1">
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold font-mono ${trendColors[trendType]}`}>
              {trend}
            </span>
          </div>
        )}
      </div>

      <div className={`p-3.5 rounded-2xl bg-[#f5f0e8] text-[#0d0d0d] transition duration-300`}>
        <Icon className="w-6 h-6 shrink-0" />
      </div>
    </article>
  );
}
