export default function ArtsSection() {
  return (
    <section className="mt-16">
      <h2 className="text-2xl font-bold">Arts associés</h2>
      <p className="mt-2 text-sm text-[#5c5c5c]">Expositions, performances et rencontres interdisciplinaires.</p>

      <div className="mt-6 grid gap-6 sm:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="rounded-2xl bg-white p-4 shadow">
            <div className="h-36 w-full overflow-hidden rounded-lg bg-gray-100">
              <img src={`/images/art-${i}.svg`} alt={`Art ${i}`} className="h-full w-full object-cover" />
            </div>
            <h3 className="mt-3 font-semibold">Performance {i}</h3>
            <p className="mt-2 text-sm text-[#5c5c5c]">Courte description de la performance ou exposition.</p>
          </div>
        ))}
      </div>
    </section>
  );
}
