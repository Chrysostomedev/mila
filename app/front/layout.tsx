import type { ReactNode } from 'react';
import FrontHeader from '../../components/front/header';
import Footer from '../../components/front/Footer';

export default function FrontLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f5f0e8] text-[#0d0d0d] flex flex-col">
      <FrontHeader />
      <main className="flex-grow pt-16">{children}</main>
      <Footer />
    </div>
  );
}
