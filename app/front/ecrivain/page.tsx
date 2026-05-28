"use client";

import { useState } from 'react';
import { PenTool, Feather, HelpCircle, FileText, Send, Sparkles } from 'lucide-react';

export default function EcrivainPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', genre: 'Roman', title: '', synopsis: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.title) return;
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 space-y-16">
      {/* Page Header */}
      <div className="space-y-4 text-center max-w-2xl mx-auto">
        <span className="badge-honneur badge-orange text-xs">Accompagnement Littéraire</span>
        <h1 className="text-5xl font-black font-display uppercase tracking-tight text-[#0d0d0d]">
          L&apos;Espace Écrivain
        </h1>
        <p className="text-sm text-[#5c5c5c] font-body">
          Un espace d&apos;orientation, de conseil à l&apos;édition et d&apos;aide à la structuration pour tous les auteurs émergents d&apos;Afrique francophone.
        </p>
      </div>

      {/* Split editorial description */}
      <div className="grid lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Feather className="w-5 h-5 text-[#e8520a]" />
            <h2 className="text-2xl font-black font-display uppercase tracking-wider text-[#0d0d0d]">
              Accompagner les Nouvelles Plumes
            </h2>
          </div>
          <div className="font-body text-sm text-[#5c5c5c] leading-relaxed space-y-4">
            <p>
              Parce que publier son premier manuscrit relève souvent du parcours du combattant, le MILA met en place un espace de conseil personnalisé. Des éditeurs, correcteurs et agents littéraires sont à votre disposition durant toute la durée du salon.
            </p>
            <p>
              Bénéficiez de séances de relecture critiques de vos premiers chapitres (sur rendez-vous) et d&apos;ateliers thématiques pour comprendre les mécanismes du contrat d&apos;édition et du droit d&apos;auteur.
            </p>
          </div>
        </div>

        {/* Feature list */}
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-white border-2 border-black p-6 rounded-2xl shadow-[4px_4px_0px_0px_#0d0d0d] space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#e8520a]/15 text-[#e8520a] flex items-center justify-center font-bold">1</div>
            <h3 className="font-display font-bold uppercase text-xs">Clinique du Manuscrit</h3>
            <p className="text-[11px] text-[#5c5c5c] font-body">Diagnostic gratuit de 15 minutes sur la structure de votre récit.</p>
          </div>
          <div className="bg-white border-2 border-black p-6 rounded-2xl shadow-[4px_4px_0px_0px_#0d0d0d] space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#1b6b3a]/15 text-[#1b6b3a] flex items-center justify-center font-bold">2</div>
            <h3 className="font-display font-bold uppercase text-xs">Atelier Pitch</h3>
            <p className="text-[11px] text-[#5c5c5c] font-body">Apprenez à présenter votre projet éditorial en moins de 3 minutes.</p>
          </div>
          <div className="bg-white border-2 border-black p-6 rounded-2xl shadow-[4px_4px_0px_0px_#0d0d0d] space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#c8940a]/15 text-[#c8940a] flex items-center justify-center font-bold">3</div>
            <h3 className="font-display font-bold uppercase text-xs">Bourses de Création</h3>
            <p className="text-[11px] text-[#5c5c5c] font-body">Découvrez les programmes de résidences littéraires d&apos;Afrique centrale.</p>
          </div>
          <div className="bg-white border-2 border-black p-6 rounded-2xl shadow-[4px_4px_0px_0px_#0d0d0d] space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#0d0d0d]/15 text-[#0d0d0d] flex items-center justify-center font-bold">4</div>
            <h3 className="font-display font-bold uppercase text-xs">Rencontres Éditeurs</h3>
            <p className="text-[11px] text-[#5c5c5c] font-body">Des speed-meetings organisés le vendredi 24 juillet après-midi.</p>
          </div>
        </div>
      </div>

      {/* Manuscript Submission Form */}
      <section className="bg-[#ede7da] border-4 border-black rounded-[2.5rem] p-8 sm:p-12 shadow-[10px_10px_0px_0px_#0d0d0d] max-w-3xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <PenTool className="w-8 h-8 text-[#e8520a] mx-auto" />
          <h3 className="text-2xl sm:text-3xl font-black font-display uppercase tracking-wider text-[#0d0d0d]">
            Soumettre un Projet
          </h3>
          <p className="text-xs text-[#5c5c5c] font-body max-w-md mx-auto">
            Vous avez un projet de roman, de nouvelles ou d&apos;essai ? Remplissez ce formulaire pour solliciter une session de critique littéraire.
          </p>
        </div>

        {submitted ? (
          <div className="bg-white border-2 border-black p-8 rounded-2xl text-center space-y-4">
            <Sparkles className="w-8 h-8 text-[#1b6b3a] mx-auto" />
            <h4 className="font-display font-bold uppercase text-lg text-black">
              Projet Enregistré avec Succès !
            </h4>
            <p className="text-xs text-[#5c5c5c] font-body max-w-sm mx-auto">
              Merci <span className="font-semibold">{formData.name}</span>. Notre comité de lecture étudiera votre projet &quot;{formData.title}&quot; et vous enverra une convocation par email sous 48h.
            </p>
            <button 
              onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', genre: 'Roman', title: '', synopsis: '' }); }}
              className="btn-outline text-[10px] py-2"
            >
              Soumettre un autre projet
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-mono font-bold uppercase text-[#5c5c5c]">Votre Nom complet</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ex: Koffi Kouassi"
                  className="w-full bg-white border-2 border-black rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#e8520a]"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono font-bold uppercase text-[#5c5c5c]">Votre Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="koffi@example.com"
                  className="w-full bg-white border-2 border-black rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#e8520a]"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-mono font-bold uppercase text-[#5c5c5c]">Genre Littéraire</label>
                <select
                  value={formData.genre}
                  onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
                  className="w-full bg-white border-2 border-black rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#e8520a]"
                >
                  <option>Roman</option>
                  <option>Recueil de nouvelles</option>
                  <option>Poésie</option>
                  <option>Bande dessinée</option>
                  <option>Essai</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono font-bold uppercase text-[#5c5c5c]">Titre Provisoire</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Ex: Les murmures de la lagune"
                  className="w-full bg-white border-2 border-black rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#e8520a]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono font-bold uppercase text-[#5c5c5c]">Synopsis (Bref résumé)</label>
              <textarea
                rows={4}
                required
                value={formData.synopsis}
                onChange={(e) => setFormData({ ...formData, synopsis: e.target.value })}
                placeholder="Décrivez les thèmes, l'intrigue principale et les personnages en quelques lignes..."
                className="w-full bg-white border-2 border-black rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#e8520a]"
              />
            </div>

            <div className="text-center pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#e8520a] hover:bg-black text-white text-xs font-bold uppercase tracking-wider font-display rounded-xl transition duration-200 shadow-[4px_4px_0px_0px_#0d0d0d]"
              >
                <span>Envoyer le manuscrit</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
