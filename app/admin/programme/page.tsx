"use client";

import { useEffect, useState } from 'react';
import { mockSessions, Session } from '../../../lib/data/mockData';
import DataTable from '../../../components/admin/data/DataTable';
import { PlusCircle, Trash2, Calendar, MapPin, Users, Clock } from 'lucide-react';
import RightDrawer from '../../../components/admin/data/RightDrawer';
import ConfirmModal from '../../../components/admin/data/ConfirmModal';

const STORAGE_SESSIONS_KEY = 'mila_admin_sessions';

const activityTypes = ['Conférence', 'Table ronde', 'Atelier', 'Dédicace', 'Performance'] as const;

export default function AdminProgrammePage() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [type, setType] = useState<Session['type']>('Table ronde');
  const [day, setDay] = useState<Session['day']>(1);
  
  // Time interval states
  const [startHour, setStartHour] = useState('09');
  const [startMin, setStartMin] = useState('00');
  const [endHour, setEndHour] = useState('10');
  const [endMin, setEndMin] = useState('30');
  
  const [location, setLocation] = useState('');
  const [speakersInput, setSpeakersInput] = useState('');
  const [description, setDescription] = useState('');

  // Load from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_SESSIONS_KEY);
      if (!stored) {
        localStorage.setItem(STORAGE_SESSIONS_KEY, JSON.stringify(mockSessions));
        setSessions(mockSessions);
      } else {
        setSessions(JSON.parse(stored));
      }
    }
  }, []);

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !location || !description) return;

    // Build time string like "09h00 - 11h30"
    const timeInterval = `${startHour}h${startMin} - ${endHour}h${endMin}`;

    // Process speakers comma list
    const speakers = speakersInput
      ? speakersInput.split(',').map((s) => s.trim()).filter(Boolean)
      : [];

    const newSession: Session = {
      id: `sess-${Date.now()}`,
      title,
      type,
      day: Number(day) as Session['day'],
      time: timeInterval,
      location,
      speakers,
      description,
    };

    const updated = [...sessions, newSession];
    setSessions(updated);
    localStorage.setItem(STORAGE_SESSIONS_KEY, JSON.stringify(updated));

    // Reset Form
    setTitle('');
    setType('Table ronde');
    setDay(1);
    setStartHour('09');
    setStartMin('00');
    setEndHour('10');
    setEndMin('30');
    setLocation('');
    setSpeakersInput('');
    setDescription('');
    setShowAddForm(false);
  }

  function handleDeleteClick(id: string) {
    setDeleteTarget(id);
    setShowDeleteConfirm(true);
  }

  function handleDeleteConfirm() {
    if (deleteTarget) {
      const updated = sessions.filter((s) => s.id !== deleteTarget);
      setSessions(updated);
      localStorage.setItem(STORAGE_SESSIONS_KEY, JSON.stringify(updated));
    }
    setDeleteTarget(null);
  }

  const columns = [
    {
      header: 'Jour',
      accessor: 'day',
      cell: (row: Session) => (
        <span className="badge-honneur badge-black text-[10px] whitespace-nowrap">
          Jour {row.day}
        </span>
      ),
    },
    {
      header: 'Horaire & Lieu',
      accessor: 'time',
      cell: (row: Session) => (
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#e8520a]">
            <Clock className="w-3.5 h-3.5" />
            <span>{row.time}</span>
          </div>
          <div className="flex items-center gap-1 text-[11px] text-[#5c5c5c]">
            <MapPin className="w-3 h-3" />
            <span>{row.location}</span>
          </div>
        </div>
      ),
    },
    {
      header: 'Activité',
      accessor: 'title',
      cell: (row: Session) => {
        const typeColors = {
          'Table ronde': 'bg-[#c8940a]/10 text-[#c8940a] border-[#c8940a]/20',
          Atelier: 'bg-[#1b6b3a]/10 text-[#1b6b3a] border-[#1b6b3a]/20',
          Conférence: 'bg-[#e8520a]/10 text-[#e8520a] border-[#e8520a]/20',
          Dédicace: 'bg-[#5c5c5c]/10 text-[#5c5c5c] border-black/[.08]',
          Performance: 'bg-[#0d0d0d]/10 text-[#0d0d0d] border-black/[.1]',
        };
        return (
          <div className="space-y-1 max-w-sm">
            <span className="font-semibold text-[#0d0d0d] block leading-snug">{row.title}</span>
            <span className={`inline-block text-[9px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded-full border ${typeColors[row.type] || 'bg-gray-100 text-gray-800'}`}>
              {row.type}
            </span>
          </div>
        );
      },
    },
    {
      header: 'Intervenants',
      accessor: 'speakers',
      cell: (row: Session) => (
        <div className="flex flex-wrap gap-1 max-w-[200px]">
          {row.speakers.length > 0 ? (
            row.speakers.map((sp, idx) => (
              <span key={idx} className="text-[10px] font-semibold px-2 py-0.5 bg-[#f5f0e8] text-[#0d0d0d] rounded-md">
                {sp}
              </span>
            ))
          ) : (
            <span className="text-xs text-gray-400 italic">Aucun</span>
          )}
        </div>
      ),
    },
    {
      header: 'Action',
      accessor: 'id',
      cell: (row: Session) => (
        <button
          onClick={() => handleDeleteClick(row.id)}
          className="p-2 bg-red-500/10 hover:bg-red-600 hover:text-white text-red-600 rounded-xl transition duration-150"
          title="Supprimer la session"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      ),
    },
  ];

  // Hours list (e.g. 07:00 to 22:00)
  const hours = Array.from({ length: 16 }, (_, i) => String(i + 7).padStart(2, '0'));
  // Minutes list
  const minutes = ['00', '15', '30', '45'];

  return (
    <div className="space-y-6">
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold font-display uppercase tracking-wider text-[#0d0d0d]">
            Gestion du Programme du Festival
          </h2>
          <p className="text-xs text-[#5c5c5c] font-body mt-1">
            Planifiez, modifiez et supprimez les activités prévues pour les 3 jours du festival.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#e8520a] hover:bg-[#c4400a] text-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider font-display transition self-start sm:self-auto shadow-md shadow-[#e8520a]/10"
        >
          <PlusCircle className="w-4 h-4 shrink-0" />
          <span>Créer une activité</span>
        </button>
      </section>

      {/* Slide-over Right Drawer Form */}
      <RightDrawer
        isOpen={showAddForm}
        onClose={() => setShowAddForm(false)}
        title="Ajouter une nouvelle activité"
      >
        <form onSubmit={handleAdd} className="space-y-5">
          <p className="text-xs text-[#5c5c5c] leading-relaxed">
            Saisissez les informations de la programmation officielle pour l'ajouter au calendrier du festival.
          </p>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Titre de l'activité *</label>
            <input
              required
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Conférence inaugurale..."
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition"
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Type d'activité *</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as Session['type'])}
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition font-display uppercase tracking-wider text-sm"
            >
              {activityTypes.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Jour du festival *</label>
            <select
              value={day}
              onChange={(e) => setDay(Number(e.target.value) as Session['day'])}
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition font-body text-xs"
            >
              <option value={1}>Jour 1 — Jeudi 23 Juillet</option>
              <option value={2}>Jour 2 — Vendredi 24 Juillet</option>
              <option value={3}>Jour 3 — Samedi 25 Juillet</option>
            </select>
          </div>
          
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Intervalle d'heure (Début - Fin) *</label>
            <div className="flex items-center gap-2">
              <div className="flex items-center bg-[#f5f0e8]/50 border border-black/[.08] rounded-xl px-2 py-1 flex-grow">
                <select
                  value={startHour}
                  onChange={(e) => setStartHour(e.target.value)}
                  className="bg-transparent border-none text-xs outline-none py-1.5 pr-2 focus:ring-0"
                >
                  {hours.map((h) => (
                    <option key={h} value={h}>{h}h</option>
                  ))}
                </select>
                <span className="text-xs text-[#5c5c5c] px-1">:</span>
                <select
                  value={startMin}
                  onChange={(e) => setStartMin(e.target.value)}
                  className="bg-transparent border-none text-xs outline-none py-1.5 focus:ring-0"
                >
                  {minutes.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
              
              <span className="text-xs font-bold text-[#5c5c5c]">à</span>

              <div className="flex items-center bg-[#f5f0e8]/50 border border-black/[.08] rounded-xl px-2 py-1 flex-grow">
                <select
                  value={endHour}
                  onChange={(e) => setEndHour(e.target.value)}
                  className="bg-transparent border-none text-xs outline-none py-1.5 pr-2 focus:ring-0"
                >
                  {hours.map((h) => (
                    <option key={h} value={h}>{h}h</option>
                  ))}
                </select>
                <span className="text-xs text-[#5c5c5c] px-1">:</span>
                <select
                  value={endMin}
                  onChange={(e) => setEndMin(e.target.value)}
                  className="bg-transparent border-none text-xs outline-none py-1.5 focus:ring-0"
                >
                  {minutes.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Lieu / Espace de la bibliothèque *</label>
            <input
              required
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Ex: Grande Salle Hortense Aka-Anghui"
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition"
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Intervenants (séparés par une virgule)</label>
            <input
              type="text"
              value={speakersInput}
              onChange={(e) => setSpeakersInput(e.target.value)}
              placeholder="Ex: Anzata Ouattara, Bessora, Gauz"
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition"
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Description / Contenu de la séance *</label>
            <textarea
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Décrivez les thématiques, questions abordées ou déroulement..."
              rows={4}
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition"
            />
          </div>

          <div className="flex gap-3 justify-end border-t border-black/[.04] pt-4 mt-6">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-5 py-3 text-xs rounded-xl border border-black/[.08] hover:bg-[#f5f0e8]/40 font-semibold transition"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-5 py-3 text-xs rounded-xl bg-[#0d0d0d] hover:bg-[#e8520a] text-white font-bold transition shadow-md"
            >
              Ajouter l'activité
            </button>
          </div>
        </form>
      </RightDrawer>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={showDeleteConfirm}
        onClose={() => { setShowDeleteConfirm(false); setDeleteTarget(null); }}
        onConfirm={handleDeleteConfirm}
        variant="danger"
        title="Supprimer l'activité"
        message="Voulez-vous vraiment supprimer cette activité du programme officiel ? Cette action est irréversible."
        confirmLabel="Supprimer"
      />

      <DataTable
        columns={columns}
        data={sessions}
        searchPlaceholder="Rechercher une activité ou un lieu..."
        searchKey="title"
      />
    </div>
  );
}
