"use client";

import { useEffect, useState } from 'react';
import { mockBooks, Book } from '../../../lib/data/mockData';
import DataTable from '../../../components/admin/data/DataTable';
import { PlusCircle, Trash2 } from 'lucide-react';
import RightDrawer from '../../../components/admin/data/RightDrawer';
import ConfirmModal from '../../../components/admin/data/ConfirmModal';

const STORAGE_BOOKS_KEY = 'mila_admin_books';

export default function AdminLivresPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [newPrice, setNewPrice] = useState(5000);
  const [newSummary, setNewSummary] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_BOOKS_KEY);
      if (!stored) {
        localStorage.setItem(STORAGE_BOOKS_KEY, JSON.stringify(mockBooks));
        setBooks(mockBooks);
      } else {
        setBooks(JSON.parse(stored));
      }
    }
  }, []);

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!newTitle || !newAuthor) return;

    // Use a random cover SVG from existing ones
    const randomIdx = Math.floor(Math.random() * 4) + 1;
    const newBook: Book = {
      id: `bk-${Date.now()}`,
      title: newTitle,
      author: newAuthor,
      category: newCategory || 'Roman',
      price: Number(newPrice),
      cover: `/images/book-${randomIdx}.svg`,
      summary: newSummary || 'Résumé du livre exposé.',
    };

    const updated = [...books, newBook];
    setBooks(updated);
    localStorage.setItem(STORAGE_BOOKS_KEY, JSON.stringify(updated));

    // Reset Form
    setNewTitle('');
    setNewAuthor('');
    setNewCategory('');
    setNewPrice(5000);
    setNewSummary('');
    setShowAddForm(false);
  }

  function handleDeleteClick(id: string) {
    setDeleteTarget(id);
    setShowDeleteConfirm(true);
  }

  function handleDeleteConfirm() {
    if (deleteTarget) {
      const updated = books.filter((b) => b.id !== deleteTarget);
      setBooks(updated);
      localStorage.setItem(STORAGE_BOOKS_KEY, JSON.stringify(updated));
    }
    setDeleteTarget(null);
  }

  const columns = [
    {
      header: 'Couverture',
      accessor: 'cover',
      cell: (row: Book) => (
        <div className="w-10 h-14 rounded-lg bg-gray-100 overflow-hidden shadow-sm border border-black/[.08]">
          <img src={row.cover} alt={row.title} className="w-full h-full object-cover" />
        </div>
      ),
    },
    {
      header: 'Titre & Catégorie',
      accessor: 'title',
      cell: (row: Book) => (
        <div>
          <span className="font-semibold text-[#0d0d0d] block">{row.title}</span>
          <span className="text-xs text-[#5c5c5c] block font-display uppercase tracking-wider">{row.category}</span>
        </div>
      ),
    },
    {
      header: 'Auteur',
      accessor: 'author',
    },
    {
      header: 'Prix (XOF)',
      accessor: 'price',
      cell: (row: Book) => (
        <span className="font-mono text-xs">{row.price.toLocaleString('fr-FR')} XOF</span>
      ),
    },
    {
      header: 'Action',
      accessor: 'id',
      cell: (row: Book) => (
        <button
          onClick={() => handleDeleteClick(row.id)}
          className="p-2 bg-red-500/10 hover:bg-red-600 hover:text-white text-red-600 rounded-xl transition duration-150"
          title="Retirer du catalogue"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold font-display uppercase tracking-wider text-[#0d0d0d]">
            Catalogue de Livres Exposés
          </h2>
          <p className="text-xs text-[#5c5c5c] font-body mt-1">
            Gérez la liste des livres d'auteurs invités présentés au salon littéraire.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#e8520a] hover:bg-[#c4400a] text-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider font-display transition self-start sm:self-auto shadow-md shadow-[#e8520a]/10"
        >
          <PlusCircle className="w-4 h-4 shrink-0" />
          <span>Exposer un livre</span>
        </button>
      </section>

      {/* Slide-over Right Drawer Form */}
      <RightDrawer
        isOpen={showAddForm}
        onClose={() => setShowAddForm(false)}
        title="Exposer un livre"
      >
        <form onSubmit={handleAdd} className="space-y-5">
          <p className="text-xs text-[#5c5c5c] leading-relaxed">
            Ajoutez un ouvrage d'un auteur invité pour qu'il figure dans la bibliothèque/librairie du site.
          </p>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Titre de l'ouvrage *</label>
            <input
              required
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Titre de l'ouvrage"
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition"
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Nom de l'auteur *</label>
            <input
              required
              type="text"
              value={newAuthor}
              onChange={(e) => setNewAuthor(e.target.value)}
              placeholder="Nom de l'auteur"
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition"
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Catégorie / Genre *</label>
            <input
              type="text"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              placeholder="Catégorie (ex: Roman, Nouvelles, Poésie)"
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition"
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Prix en XOF *</label>
            <input
              type="number"
              value={newPrice}
              onChange={(e) => setNewPrice(Number(e.target.value))}
              placeholder="Prix en XOF"
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition font-mono"
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Résumé de l'œuvre</label>
            <textarea
              value={newSummary}
              onChange={(e) => setNewSummary(e.target.value)}
              placeholder="Résumé de l'œuvre..."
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
              Exposer le livre
            </button>
          </div>
        </form>
      </RightDrawer>

      <ConfirmModal
        isOpen={showDeleteConfirm}
        onClose={() => { setShowDeleteConfirm(false); setDeleteTarget(null); }}
        onConfirm={handleDeleteConfirm}
        variant="danger"
        title="Supprimer le livre"
        message="Voulez-vous vraiment supprimer ce livre du catalogue d'exposition ?"
        confirmLabel="Supprimer"
      />

      <DataTable
        columns={columns}
        data={books}
        searchPlaceholder="Rechercher un livre..."
        searchKey="title"
      />
    </div>
  );
}
