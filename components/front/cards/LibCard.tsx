type LibCardProps = {
  title: string;
  description: string;
};

export default function LibCard({ title, description }: LibCardProps) {
  return (
    <div className="rounded-[2rem] border border-black/[.06] bg-white p-6 shadow-[0_30px_60px_rgba(0,0,0,0.04)]">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#e8520a]">MILA</p>
      <h3 className="mt-4 text-2xl font-semibold text-[#0d0d0d]">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-[#5c5c5c]">{description}</p>
    </div>
  );
}
