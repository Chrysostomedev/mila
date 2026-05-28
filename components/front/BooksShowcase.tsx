"use client";
import Image from 'next/image';

const books = [
  { id: 1, title: 'Les Coups de la Vie', author: 'Auteur·ice 1', bg: 'bg-[#E8520A]' },
  { id: 2, title: 'Vous, les Ancêtres',  author: 'Auteur·ice 2', bg: 'bg-[#1B6B3A]' },
  { id: 3, title: 'Oiseau-Mère',         author: 'Auteur·ice 3', bg: 'bg-[#0D0D0D]' },
  { id: 4, title: 'La Lumière du Jour',  author: 'Auteur·ice 4', bg: 'bg-[#C4400A]' },
];

export default function BooksShowcase() {
  return (
    <section className="mt-16 bg-[#0D0D0D] rounded-sm overflow-hidden p-8">
      {/* Header */}
      <div className="flex items-baseline justify-between mb-6">
        <div>
          <p className="font-display text-[11px] font-semibold tracking-[.18em] uppercase text-[#E8520A]">
            Livres &amp; Découvertes
          </p>
          <p className="mt-1 text-sm italic text-white/40">
            Sélection d&apos;ouvrages présentés au salon
          </p>
        </div>
        
        <a href="/front/programme"
          className="font-display text-[11px] font-semibold tracking-[.1em] uppercase text-[#E8520A] border-b border-[#E8520A]/40 pb-px hover:border-[#E8520A] transition-colors"
        >
          Tous les livres →
        </a>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {books.map((book, i) => (
          <div
            key={book.id}
            className="group cursor-pointer"
            style={{ animation: `floatCard 3s ease-in-out infinite`, animationDelay: `${i * 0.4}s` }}
          >
            <div
              className={`relative aspect-[3/4] ${book.bg} rounded-[2px] overflow-hidden
                transition-transform duration-300 ease-[cubic-bezier(.34,1.56,.64,1)]
                group-hover:-translate-y-2 group-hover:rotate-[-1deg]`}
            >
              <Image
                src={`/images/book-${book.id}.svg`}
                alt={book.title}
                fill
                className="object-cover"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
            </div>
            <p className="mt-2 text-sm italic text-white/80 leading-tight">{book.title}</p>
            <p className="mt-0.5 font-display text-[11px] tracking-[.05em] uppercase text-white/35">
              {book.author}
            </p>
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes floatCard {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-6px); }
        }
      `}</style>
    </section>
  );
}