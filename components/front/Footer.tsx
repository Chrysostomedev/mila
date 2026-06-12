import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-black/8 bg-white/60 backdrop-blur-sm py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Col */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="font-display text-2xl font-black tracking-wider text-[#0D0D0D]">MILA</span>
              <div className="h-1 w-12 bg-[#E8520A] mt-2 mb-4" />
              <p className="text-xs text-[#5C5C5C] leading-relaxed max-w-[240px]">
                Meeting International du Livre et des Arts Associés. Une plateforme d'échange culturel d'envergure internationale à Abidjan.
              </p>
            </div>
            <div className="mt-6 text-xs text-[#A8A8A8]">
              Thème : "Ressusciter le Futur, Visualiser le Passé."
            </div>
          </div>

          {/* Col 1: L'Événement */}
          <div>
            <h5 className="font-display text-xs font-bold uppercase tracking-widest text-[#E8520A] mb-4">L'Événement</h5>
            <ul className="space-y-2.5 text-xs font-medium text-[#0D0D0D]/70">
              <li><Link href="/front/programme" className="hover:text-[#E8520A] transition-colors">Le Programme Officiel</Link></li>
              {/* <li><Link href="/front/inscription" className="hover:text-[#E8520A] transition-colors font-bold text-[#E8520A]">S'inscrire au Salon</Link></li> */}
              <li><Link href="/front/prix" className="hover:text-[#E8520A] transition-colors">Le Prix Littéraire MILA</Link></li>
              <li><Link href="/front/galerie" className="hover:text-[#E8520A] transition-colors">Galerie & Rétrospectives</Link></li>
              <li><Link href="/front/pays-invites" className="hover:text-[#E8520A] transition-colors">Pays à l'honneur : Gabon</Link></li>
            </ul>
          </div>

          {/* Col 2: Découvrir & Participer */}
          <div>
            <h5 className="font-display text-xs font-bold uppercase tracking-widest text-[#0D0D0D] mb-4">Participer</h5>
            <ul className="space-y-2.5 text-xs font-medium text-[#0D0D0D]/70">
              <li><Link href="/front/auteurs" className="hover:text-[#E8520A] transition-colors">Auteurs Invités</Link></li>
              {/* <li><Link href="/front/ecrivain" className="hover:text-[#E8520A] transition-colors">Devenir Écrivain</Link></li> */}
              <li><Link href="/front/partenaires" className="hover:text-[#E8520A] transition-colors">Nos Partenaires & Sponsors</Link></li>
              <li><Link href="/front/actualites" className="hover:text-[#E8520A] transition-colors">Actualités</Link></li>
              <li><Link href="/front/blog" className="hover:text-[#E8520A] transition-colors">Le Blog du Salon</Link></li>
            </ul>
          </div>

          {/* Col 3: Newsletter & Contact */}
          <div>
            <h5 className="font-display text-xs font-bold uppercase tracking-widest text-[#0D0D0D] mb-4">Restez Connecté</h5>
            <p className="text-xs text-[#5C5C5C] mb-4 leading-relaxed">
              Inscrivez-vous pour recevoir les communiqués de presse et informations exclusives du MILA.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                required
                className="flex-1 bg-white rounded-[2px] border border-black/10 px-3 py-2 text-xs focus:outline-none focus:border-[#E8520A]"
                placeholder="votre.email@exemple.com"
              />
              <button
                type="submit"
                className="bg-[#E8520A] text-white font-display text-[10px] font-bold uppercase tracking-wider px-4 py-2 rounded-[2px] hover:bg-[#C4400A] transition-colors"
              >
                Rejoindre
              </button>
            </form>
            <div className="mt-6 text-xs text-[#5C5C5C]">
              <p className="font-semibold text-[#0D0D0D]">Contact Secrétariat :</p>
              <p className="mt-1">info@mila.ci</p>
              <p>Abidjan, Côte d'Ivoire</p>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-12 pt-8 border-t border-black/5 flex flex-wrap justify-between items-center gap-4 text-xs text-[#A8A8A8]">
          <p>© {new Date().getFullYear()} MILA — Meeting International du Livre et des Arts. Tous droits réservés.</p>
          
        </div>
      </div>
    </footer>
  );
}
