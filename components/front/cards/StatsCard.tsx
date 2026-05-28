type Variant = 'light' | 'dark' | 'green';

type StatsCardProps = {
  value: string;
  label: string;
  variant?: Variant;
};

const themes: Record<Variant, { bg: string; num: string; sub: string; bar: string }> = {
  light: { bg: 'bg-[#F5F0E8]', num: 'text-[#0D0D0D]', sub: 'text-[#5C5C5C]', bar: 'bg-[#E8520A]' },
  dark:  { bg: 'bg-[#0D0D0D]', num: 'text-white',      sub: 'text-white/50',   bar: 'bg-[#E8520A]' },
  green: { bg: 'bg-[#1B6B3A]', num: 'text-white',      sub: 'text-white/60',   bar: 'bg-[#C8940A]' },
};

export default function StatsCard({ value, label, variant = 'light' }: StatsCardProps) {
  const t = themes[variant];
  return (
    <article className={`relative overflow-hidden ${t.bg} p-5 sm:p-7 flex sm:block items-center gap-4 sm:gap-0`}>
      <div className={`absolute top-0 left-0 w-full h-[3px] ${t.bar}`} />

      {/* Sur mobile : chiffre + label côte à côte. Sur sm+ : empilé */}
      <p className={`font-display text-4xl sm:text-5xl font-bold leading-none shrink-0 ${t.num}`}>
        {value}
      </p>
      <div>
        <p className={`text-sm leading-relaxed italic ${t.sub} sm:mt-2`}>{label}</p>
        <div className={`mt-2 sm:mt-4 w-7 h-[2px] ${t.bar}`} />
      </div>
    </article>
  );
}