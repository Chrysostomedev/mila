"use client";

import { useState } from 'react';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';

interface Column<T> {
  header: string;
  accessor: keyof T | string;
  cell?: (row: T) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  searchPlaceholder?: string;
  searchKey?: keyof T;
}

export default function DataTable<T extends { id: string | number }>({
  columns,
  data,
  searchPlaceholder = 'Rechercher...',
  searchKey,
}: DataTableProps<T>) {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const itemsPerPage = 6;

  // Filter data based on search
  const filteredData = searchKey && search
    ? data.filter((row) =>
        String(row[searchKey]).toLowerCase().includes(search.toLowerCase())
      )
    : data;

  // Pagination calculations
  const totalPages = Math.max(1, Math.ceil(filteredData.length / itemsPerPage));
  const startIndex = (page - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="bg-white rounded-2xl border border-black/[.06] shadow-sm overflow-hidden">
      {/* Header / Search bar */}
      {searchKey && (
        <div className="p-4 border-b border-black/[.04] bg-white flex items-center justify-between gap-4">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5c5c5c]" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder={searchPlaceholder}
              className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none transition focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20"
            />
          </div>
          <div className="text-xs text-[#5c5c5c]">
            {filteredData.length} élément(s) trouvé(s)
          </div>
        </div>
      )}

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#f5f0e8]/60 border-b border-black/[.06]">
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  className="px-6 py-4 text-xs font-bold uppercase tracking-wider font-display text-[#0d0d0d]"
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-black/[.04]">
            {paginatedData.length > 0 ? (
              paginatedData.map((row) => (
                <tr key={row.id} className="hover:bg-[#f5f0e8]/20 transition-all duration-150">
                  {columns.map((col, idx) => (
                    <td key={idx} className="px-6 py-4 text-sm text-[#0d0d0d] font-body">
                      {col.cell
                        ? col.cell(row)
                        : (row[col.accessor as keyof T] as unknown as React.ReactNode)}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-6 py-12 text-center text-sm text-[#5c5c5c] font-body"
                >
                  Aucune donnée disponible.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination controls */}
      {totalPages > 1 && (
        <div className="p-4 border-t border-black/[.04] bg-[#f5f0e8]/10 flex items-center justify-between">
          <span className="text-xs text-[#5c5c5c]">
            Page {page} sur {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-1.5 rounded-lg border border-black/[.06] bg-white disabled:opacity-40 disabled:hover:bg-white hover:bg-[#f5f0e8]/50 transition"
            >
              <ChevronLeft className="w-4 h-4 text-[#0d0d0d]" />
            </button>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-1.5 rounded-lg border border-black/[.06] bg-white disabled:opacity-40 disabled:hover:bg-white hover:bg-[#f5f0e8]/50 transition"
            >
              <ChevronRight className="w-4 h-4 text-[#0d0d0d]" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
