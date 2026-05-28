type Activity = { title: string; image: string; excerpt?: string };

const items: Activity[] = [
  { title: 'Rencontres & Débats', image: '/images/activity1.svg', excerpt: 'Panels et discussions avec auteurs.' },
  { title: 'Ateliers', image: '/images/activity2.svg', excerpt: 'Ateliers d’écriture et d’illustration.' },
  { title: 'Lectures', image: '/images/activity3.svg', excerpt: 'Lectures publiques et performances.' },
];

export default function Activities() {
  return (
    <section className="mt-16">
      <h2 className="text-2xl font-bold">Activités</h2>
      <p className="mt-2 text-sm text-[#5c5c5c]">Panels, ateliers et rencontres animées.</p>
      <div className="mt-6 grid gap-6 sm:grid-cols-3">
        {items.map((it) => (
          <article key={it.title} className="overflow-hidden rounded-2xl bg-white shadow-md">
            <div className="h-44 w-full bg-gray-100">
              <img src={it.image} alt={it.title} className="h-full w-full object-cover" />
            </div>
            <div className="p-4">
              <h3 className="font-semibold">{it.title}</h3>
              <p className="mt-2 text-sm text-[#5c5c5c]">{it.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
