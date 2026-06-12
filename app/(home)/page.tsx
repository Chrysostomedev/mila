import Hero from '../../components/front/Hero';
import AuteurHonneurSection from '../../components/front/AuteurHonneurSection';
import EventHighlights from '../../components/front/EventHighlights';
import ParticipantsCounter from '../../components/front/ParticipantsCounter';
import Activities from '../../components/front/Activities';
import MotCommissaireSection from '../../components/front/MotCommissaireSection';
import PartnersCarousel from '../../components/front/PartnersCarousel';
import BooksShowcase from '../../components/front/BooksShowcase';
import ArtsSection from '../../components/front/ArtsSection';
import ReviewsSection from '../../components/front/ReviewsSection';
import NewsSection from '../../components/front/NewsSection';
import PricingCTA from '../../components/front/PricingCTA';

export default function AccueilPage() {
  return (
    <>
      <Hero />

      {/* Auteur à l'honneur — section premium pleine largeur */}
      <AuteurHonneurSection />

      <div className="mx-auto max-w-7xl px-6 pb-24 sm:px-8">
        {/* Section highlights festival juste après le Hero */}
        <EventHighlights />

        {/* Compteur participants par édition */}
        <ParticipantsCounter />

        {/* Activités */}
        <Activities />

        {/* Mot du Commissaire */}
        <MotCommissaireSection />

        {/* Partenaires — défilé de logos */}
        <PartnersCarousel />

        {/* Livres en vedette */}
        <BooksShowcase />

        <ArtsSection />
        <ReviewsSection />
        <NewsSection />
        <PricingCTA />
      </div>
    </>
  );
}
