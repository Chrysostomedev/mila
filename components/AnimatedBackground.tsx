"use client";

export default function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-64 -top-40 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-[#e8520a]/20 to-[#1b6b3a]/10 blur-3xl animate-blob" />
      <div className="absolute right-[-200px] top-24 h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-[#0d0d0d]/10 to-[#e8520a]/6 blur-2xl animate-blob animation-delay-2000" />
    </div>
  );
}
