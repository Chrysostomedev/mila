export default function Footer() {
  return (
    <footer className="mt-20 border-t border-black/[.06] bg-white py-12">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid gap-8 sm:grid-cols-4">
          <div>
            <h4 className="font-bold">MILA</h4>
            <p className="mt-2 text-sm text-[#5c5c5c]">Meeting International du Livre et des Arts Associés — Abidjan.</p>
          </div>
          <div>
            <h5 className="font-semibold">Liens</h5>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href="/front/programme">Programme</a></li>
              <li><a href="/front/inscription">Inscription</a></li>
              <li><a href="/front/blog">Blog</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold">Contact</h5>
            <p className="mt-3 text-sm">contact@mila.example</p>
          </div>
          <div>
            <h5 className="font-semibold">Newsletter</h5>
            <p className="mt-3 text-sm text-[#5c5c5c]">Recevez les dernières nouvelles.</p>
            <form className="mt-3 flex items-center gap-2">
              <input className="w-full rounded-lg border border-black/[.08] px-3 py-2 text-sm" placeholder="Votre email" />
              <button className="rounded-lg bg-[#e8520a] px-4 py-2 text-sm font-semibold text-white">OK</button>
            </form>
          </div>
        </div>

        <div className="mt-8 border-t border-black/[.04] pt-6 text-sm text-[#7a7a7a]">© MILA — Tous droits réservés</div>
      </div>
    </footer>
  );
}
