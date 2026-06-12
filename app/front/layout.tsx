import type { ReactNode } from 'react';
import FrontHeader from '../../components/front/header';
import Footer from '../../components/front/Footer';
import FloatingButtons from '../../components/front/FloatingButtons';

// Inner front-end pages layout (programme, galerie, auteurs, etc.)
export default function FrontLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-transparent text-[#0D0D0D] flex flex-col">
      <FrontHeader />
      <main className="flex-grow pt-16">
        {children}
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
