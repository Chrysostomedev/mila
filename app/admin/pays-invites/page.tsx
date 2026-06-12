"use client";

import { useEffect, useState, useRef } from 'react';
import { Flag, Save, RotateCcw, HelpCircle, UploadCloud, X } from 'lucide-react';
import ConfirmModal from '../../../components/admin/data/ConfirmModal';

export interface PaysInviteConfig {
  countryName: string;
  theme: string;
  description: string;
  flagGreen: string;
  flagYellow: string;
  flagBlue: string;
  flagImage?: string;
  historyText: string;
  bulletPoints: string[];
}

const STORAGE_PAYS_INVITE_KEY = 'mila_admin_pays_invite';

const defaultPaysInviteConfig: PaysInviteConfig = {
  countryName: 'Gabon',
  theme: 'MILA #9',
  description: "Cette année, le festival met en lumière la richesse culturelle, la tradition orale et le dynamisme littéraire de la République Gabonaise. Une opportunité unique de découvrir ses plumes majeures et de célébrer les passerelles culturelles entre Libreville et Abidjan.",
  flagGreen: '#318B48',
  flagYellow: '#FCD116',
  flagBlue: '#3A75C4',
  historyText: "La littérature gabonaise est l'une des plus singulières d'Afrique centrale. Nourrie d'une riche tradition orale issue des contes Fang, Punu ou Nzebi, elle s'est développée au XXe siècle à travers la poésie et le théâtre d'engagement social. Des pionniers comme Georges Damas Aleka aux romanciers contemporains, les écrivains gabonais interrogent l'exil, la mémoire coloniale, les dynamiques urbaines et l'émancipation. MILA #9 célèbre ce patrimoine vivant à travers des tables rondes inédites.",
  bulletPoints: [
    "Deux romancières majeures de la diaspora en vedette.",
    "Un concert de clôture aux sonorités traditionnelles du Gabon.",
    "Une exposition d'art plastique contemporain gabonais."
  ]
};

export default function AdminPaysInvitesPage() {
  const [config, setConfig] = useState<PaysInviteConfig | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);
  
  // Temporary form states
  const [countryName, setCountryName] = useState('');
  const [theme, setTheme] = useState('');
  const [description, setDescription] = useState('');
  const [flagGreen, setFlagGreen] = useState('');
  const [flagYellow, setFlagYellow] = useState('');
  const [flagBlue, setFlagBlue] = useState('');
  const [flagImage, setFlagImage] = useState('');
  const [historyText, setHistoryText] = useState('');
  const [bulletInput, setBulletInput] = useState('');
  
  // File upload states
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [fileError, setFileError] = useState('');

  // Delete confirm state
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_PAYS_INVITE_KEY);
      let currentConfig: PaysInviteConfig;
      if (!stored) {
        localStorage.setItem(STORAGE_PAYS_INVITE_KEY, JSON.stringify(defaultPaysInviteConfig));
        currentConfig = defaultPaysInviteConfig;
      } else {
        currentConfig = JSON.parse(stored);
      }
      setConfig(currentConfig);
      
      // Populate states
      setCountryName(currentConfig.countryName);
      setTheme(currentConfig.theme);
      setDescription(currentConfig.description);
      setFlagGreen(currentConfig.flagGreen);
      setFlagYellow(currentConfig.flagYellow);
      setFlagBlue(currentConfig.flagBlue);
      setFlagImage(currentConfig.flagImage || '');
      setHistoryText(currentConfig.historyText);
      setBulletInput(currentConfig.bulletPoints.join('\n'));
    }
  }, []);

  // File handling
  const processFile = (file: File) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setFileError('Le fichier doit être une image.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setFileError('L\'image est trop volumineuse (max 5 Mo).');
      return;
    }
    setFileError('');
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setFlagImage(e.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) processFile(e.target.files[0]);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) processFile(e.dataTransfer.files[0]);
  };

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!countryName || !description || !historyText) return;

    const bulletPoints = bulletInput
      .split('\n')
      .map((b) => b.trim())
      .filter(Boolean);

    const updatedConfig: PaysInviteConfig = {
      countryName,
      theme,
      description,
      flagGreen,
      flagYellow,
      flagBlue,
      flagImage,
      historyText,
      bulletPoints,
    };

    setConfig(updatedConfig);
    localStorage.setItem(STORAGE_PAYS_INVITE_KEY, JSON.stringify(updatedConfig));
    
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  }

  function handleResetConfirm() {
    setConfig(defaultPaysInviteConfig);
    localStorage.setItem(STORAGE_PAYS_INVITE_KEY, JSON.stringify(defaultPaysInviteConfig));
    
    setCountryName(defaultPaysInviteConfig.countryName);
    setTheme(defaultPaysInviteConfig.theme);
    setDescription(defaultPaysInviteConfig.description);
    setFlagGreen(defaultPaysInviteConfig.flagGreen);
    setFlagYellow(defaultPaysInviteConfig.flagYellow);
    setFlagBlue(defaultPaysInviteConfig.flagBlue);
    setFlagImage(defaultPaysInviteConfig.flagImage || '');
    setHistoryText(defaultPaysInviteConfig.historyText);
    setBulletInput(defaultPaysInviteConfig.bulletPoints.join('\n'));
    setShowResetConfirm(false);
  }

  if (!config) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-10 h-10 border-4 border-[#e8520a] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-display uppercase tracking-wider text-[#0d0d0d]">
            Configuration du Pays Invité d'Honneur
          </h2>
          <p className="text-xs text-[#5c5c5c] font-body mt-1">
            Personnalisez le pays mis à l'honneur lors de cette édition du salon littéraire.
          </p>
        </div>

        <button
          onClick={() => setShowResetConfirm(true)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-black/[.08] bg-white hover:bg-neutral-50 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider font-display transition"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Réinitialiser</span>
        </button>
      </section>

      <ConfirmModal
        isOpen={showResetConfirm}
        onClose={() => setShowResetConfirm(false)}
        onConfirm={handleResetConfirm}
        variant="warning"
        title="Réinitialiser"
        message="Voulez-vous réinitialiser les paramètres du pays invité par défaut (Gabon) ?"
        confirmLabel="Réinitialiser"
      />

      {saveSuccess && (
        <div className="p-4 bg-green-50 border border-green-200 text-green-700 text-xs rounded-xl font-body">
          Configuration sauvegardée avec succès ! Les modifications ont été appliquées au front-end.
        </div>
      )}

      <div className="grid md:grid-cols-[2fr_1fr] gap-6">
        {/* Form */}
        <form onSubmit={handleSave} className="bg-white p-6 rounded-2xl border border-black/[.06] shadow-sm grid gap-4">
          <h3 className="text-sm font-bold font-display uppercase tracking-wider text-[#0d0d0d] border-b border-black/[.04] pb-2 flex items-center gap-2">
            <Flag className="w-4 h-4 text-[#e8520a]" />
            <span>Détails de l'Hommage National</span>
          </h3>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1">Nom du Pays *</label>
              <input
                required
                type="text"
                value={countryName}
                onChange={(e) => setCountryName(e.target.value)}
                placeholder="Ex: Gabon, Sénégal, France..."
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1">Thème / Édition</label>
              <input
                type="text"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                placeholder="Ex: MILA #9"
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1">Description d'introduction *</label>
            <textarea
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Texte accrocheur mettant en avant le pays..."
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition"
            />
          </div>

          <div className="border-t border-black/[.04] pt-3">
            <h4 className="text-[11px] font-bold font-display uppercase tracking-wider text-[#0d0d0d] mb-2">Couleurs du drapeau (Bande tricolore)</h4>
            <div className="grid gap-3 grid-cols-3">
              <div>
                <label className="block text-[9px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1">Bande Supérieure</label>
                <div className="flex gap-1.5 items-center">
                  <input
                    type="color"
                    value={flagGreen}
                    onChange={(e) => setFlagGreen(e.target.value)}
                    className="w-8 h-8 rounded border border-black/[.1] cursor-pointer"
                  />
                  <input
                    type="text"
                    value={flagGreen}
                    onChange={(e) => setFlagGreen(e.target.value)}
                    className="w-full px-2 py-1.5 text-[10px] font-mono rounded border border-black/[.08] bg-[#f5f0e8]/30"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-[9px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1">Bande Médiane</label>
                <div className="flex gap-1.5 items-center">
                  <input
                    type="color"
                    value={flagYellow}
                    onChange={(e) => setFlagYellow(e.target.value)}
                    className="w-8 h-8 rounded border border-black/[.1] cursor-pointer"
                  />
                  <input
                    type="text"
                    value={flagYellow}
                    onChange={(e) => setFlagYellow(e.target.value)}
                    className="w-full px-2 py-1.5 text-[10px] font-mono rounded border border-black/[.08] bg-[#f5f0e8]/30"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1">Bande Inférieure</label>
                <div className="flex gap-1.5 items-center">
                  <input
                    type="color"
                    value={flagBlue}
                    onChange={(e) => setFlagBlue(e.target.value)}
                    className="w-8 h-8 rounded border border-black/[.1] cursor-pointer"
                  />
                  <input
                    type="text"
                    value={flagBlue}
                    onChange={(e) => setFlagBlue(e.target.value)}
                    className="w-full px-2 py-1.5 text-[10px] font-mono rounded border border-black/[.08] bg-[#f5f0e8]/30"
                  />
                </div>
              </div>
            </div>

            {/* Flag Image Upload */}
            <div className="mt-4 pt-3 border-t border-black/[.04]">
              <label className="block text-[11px] font-bold font-display uppercase tracking-wider text-[#0d0d0d] mb-2">Ou uploader l'image du drapeau</label>
              <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
              <div
                onDragEnter={handleDrag} onDragOver={handleDrag} onDragLeave={handleDrag} onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition flex flex-col items-center justify-center min-h-[120px] ${
                  dragActive ? 'border-[#e8520a] bg-[#e8520a]/5' : flagImage ? 'border-green-500/40 bg-green-50/10' : 'border-black/[.08] hover:border-black/20 bg-[#f5f0e8]/30'
                }`}
              >
                {flagImage ? (
                  <div className="relative w-full h-24 rounded-lg overflow-hidden group border border-black/[.08]">
                    <img src={flagImage} alt="Drapeau" className="w-full h-full object-cover" />
                    <button type="button" onClick={(e) => { e.stopPropagation(); setFlagImage(''); }} className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white p-1 rounded-full transition shadow-md">
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2 flex flex-col items-center">
                    <div className="p-2 bg-[#e8520a]/10 text-[#e8520a] rounded-full"><UploadCloud className="w-5 h-5" /></div>
                    <div>
                      <p className="text-xs font-semibold text-[#0d0d0d]">Cliquez ou glissez une image</p>
                      <p className="text-[10px] text-[#5c5c5c] mt-0.5 font-body">PNG, JPG, SVG (Max 5 Mo)</p>
                    </div>
                  </div>
                )}
              </div>
              {fileError && <p className="text-[10px] text-red-500 font-body mt-1.5">{fileError}</p>}
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1">Histoire & Contexte (Pont Littéraire) *</label>
            <textarea
              required
              value={historyText}
              onChange={(e) => setHistoryText(e.target.value)}
              rows={4}
              placeholder="Histoire de la littérature du pays, pionniers..."
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition"
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1">Points clés d'hommage (Une ligne par point)</label>
            <textarea
              value={bulletInput}
              onChange={(e) => setBulletInput(e.target.value)}
              rows={3}
              placeholder="Ex: Deux romancières majeures de la diaspora en vedette.&#10;Un concert de clôture traditionnel..."
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition font-body"
            />
          </div>

          <div className="flex justify-end border-t border-black/[.04] pt-3">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs rounded-xl bg-[#0d0d0d] hover:bg-[#e8520a] text-white font-semibold transition shadow-sm"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Sauvegarder la configuration</span>
            </button>
          </div>
        </form>

        {/* Live Preview Card */}
        <div className="space-y-4">
          <h4 className="text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c]">Aperçu du Drapeau</h4>
          
          <div className="bg-white border-2 border-black p-4 rounded-2xl shadow-sm flex flex-col gap-4 text-center">
            {/* Visual Flag */}
            <div className="border border-black/[.1] rounded-lg overflow-hidden flex flex-col h-32 w-full shadow-inner bg-[#ede7da]">
              {flagImage ? (
                <img src={flagImage} alt="Drapeau" className="w-full h-full object-cover" />
              ) : (
                <>
                  <div className="flex-grow" style={{ backgroundColor: flagGreen || '#318B48' }} />
                  <div className="flex-grow" style={{ backgroundColor: flagYellow || '#FCD116' }} />
                  <div className="flex-grow" style={{ backgroundColor: flagBlue || '#3A75C4' }} />
                </>
              )}
            </div>
            
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-[#5c5c5c] uppercase">Invité d'Honneur</span>
              <p className="font-display font-black text-xl text-[#0d0d0d] uppercase">{countryName || 'Pays'}</p>
              <p className="text-xs text-[#e8520a] font-semibold">{theme || 'Thème'}</p>
            </div>
          </div>

          <div className="p-4 bg-yellow-50 border border-yellow-100 rounded-2xl space-y-2">
            <div className="flex items-center gap-1.5 text-yellow-800 text-xs font-semibold uppercase tracking-wider font-display">
              <HelpCircle className="w-4 h-4 shrink-0" />
              <span>Note de filtre</span>
            </div>
            <p className="text-[11px] text-yellow-800 leading-normal font-body">
              Changer le pays filtre automatiquement les auteurs correspondants dans la section front-end. Assurez-vous d'avoir des auteurs enregistrés avec le pays exact (ex: <code className="bg-white/80 px-1 py-0.5 rounded font-mono">Gabon</code>) pour qu'ils soient listés.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
