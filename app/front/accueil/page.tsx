import Hero from '../../../components/front/Hero';
import Activities from '../../../components/front/Activities';
import BooksShowcase from '../../../components/front/BooksShowcase';
import ArtsSection from '../../../components/front/ArtsSection';
import ReviewsSection from '../../../components/front/ReviewsSection';
import NewsSection from '../../../components/front/NewsSection';
import PricingCTA from '../../../components/front/PricingCTA';
import StatsCard from '../../../components/front/cards/StatsCard';
import LibCard from '../../../components/front/cards/LibCard';
import MotionLib from '../../../components/front/cards/MotionLib';

export default function AccueilPage() {
  return (
    <>
      <Hero />
      
      <div className="mx-auto max-w-7xl px-6 pb-24 sm:px-8">
        {/* Métriques */}
     <section className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#0D0D0D] rounded-sm overflow-hidden">
  <StatsCard value="22+"    label="Auteures invitées d'Afrique et d'ailleurs" variant="light" />
  <StatsCard value="45+"    label="Événements, panels et ateliers prévus"     variant="dark"  />
  <StatsCard value="3 Jours" label="Rencontres intenses — 23 au 25 Juillet 2026" variant="green" />
</section>

        {/* Sections principales */}
        <Activities />
        
        {/* Blocs expérience littéraire atypiques */}
        <section className="mt-16 grid gap-8 lg:grid-cols-2">
          <LibCard
            title="Rencontres littéraires &amp; Débats d'idées"
            description="Rencontrez les plumes les plus vibrantes du continent et débattez autour du thème : Ressusciter le Futur, Visualiser le Passé."
          />
          <MotionLib />
        </section>

        <BooksShowcase />
        <ArtsSection />
        <ReviewsSection />
        <NewsSection />
        <PricingCTA />
      </div>
    </>
  );
}
