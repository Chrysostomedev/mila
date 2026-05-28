export default function PricingCTA() {
  return (
    <section className="mt-16 bg-[#0D0D0D] rounded-sm overflow-hidden">
      {/* bande animée */}
      <div className="h-[5px] animate-stripe" style={{
        background: 'repeating-linear-gradient(90deg,#E8520A 0,#E8520A 8px,#0D0D0D 8px,#0D0D0D 16px)',
        backgroundSize: '32px 5px',
      }} />

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-8">
        <div>
          <p className="font-display text-[11px] font-semibold tracking-[.18em] uppercase text-[#E8520A]">
            Billetterie &amp; Tarifs
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold uppercase leading-tight text-white">
            Réservez votre place<br />
            <span className="text-[#E8520A]">dès maintenant</span>
          </h2>
          <p className="mt-2 text-sm italic text-white/40">
            Passes journée · week-end · professionnel
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:items-end">
          
           <a href="/front/inscription"
            className="font-display text-sm font-semibold tracking-[.08em] uppercase
              px-8 py-4 bg-[#E8520A] text-white rounded-[2px] whitespace-nowrap
              hover:bg-[#C4400A] transition-colors animate-cta-pulse"
          >
            Je m&apos;inscris →
          </a>
          
         <a  href="/front/programme"
            className="font-display text-sm font-semibold tracking-[.08em] uppercase
              px-6 py-3 bg-transparent text-white/55 border border-white/15 rounded-[2px]
              whitespace-nowrap hover:text-white hover:border-white/40 transition-colors"
          >
            Voir le programme
          </a>
        </div>
      </div>
    </section>
  );
}