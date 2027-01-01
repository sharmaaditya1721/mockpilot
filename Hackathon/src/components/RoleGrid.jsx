import { motion } from 'framer-motion';
import { Compass, Search, X } from 'lucide-react';
import { roleFilters } from '../data/roles.js';
import RoleCard from './RoleCard.jsx';

export default function RoleGrid({
  roles,
  searchTerm,
  activeFilter,
  onSearchChange,
  onFilterChange,
  onStartRole,
  onClearSearch,
}) {
  return (
    <section id="role-selection-grid" className="scroll-mt-28 space-y-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="section-label">
            <Compass className="h-3.5 w-3.5" />
            Role Catalog
          </div>
          <h2 className="section-heading mt-3">
            Choose the role you want to master
          </h2>
          <p className="section-copy">
            Filter by track or search by skill to launch a tailored mock
            interview in seconds.
          </p>
        </div>

        <div className="flex w-full max-w-sm items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 backdrop-blur-xl focus-within:border-violet-400/60 focus-within:bg-white/[0.09] focus-within:shadow-[0_0_24px_rgba(124,58,237,0.2)]">
          <Search className="h-4 w-4 shrink-0 text-indigo-300/75" />
          <input
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search roles or skills..."
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-400"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={onClearSearch}
              aria-label="Clear search"
              className="rounded-full p-0.5 text-slate-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Frosted filter pill bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap gap-2 rounded-full border border-white/10 bg-white/[0.04] p-1.5 backdrop-blur-xl">
          {roleFilters.map((filter) => {
            const active = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => onFilterChange(filter.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  active
                    ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-[0_6px_20px_rgba(124,58,237,0.45)]'
                    : 'text-slate-300 hover:bg-white/[0.08] hover:text-white'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <span className="text-xs font-medium text-slate-400">
          Showing <span className="font-semibold text-white">{roles.length}</span>{' '}
          {roles.length === 1 ? 'role' : 'roles'}
        </span>
      </div>

      {roles.length === 0 ? (
        <div className="glass-card flex flex-col items-center justify-center px-6 py-14 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-indigo-300">
            <Search className="h-6 w-6" />
          </div>
          <div className="font-display mt-5 text-xl font-bold tracking-tight text-white">
            No matching roles found
          </div>
          <p className="mt-2 max-w-md text-sm text-slate-400">
            Try a different keyword or clear your search to explore all
            available interview tracks.
          </p>
          <button
            type="button"
            onClick={onClearSearch}
            className="primary-button mt-6 px-6 py-2.5"
          >
            Clear search
          </button>
        </div>
      ) : (
        <motion.div
          layout
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {roles.map((role) => (
            <motion.div
              key={role.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.24 }}
            >
              <RoleCard role={role} onStart={onStartRole} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </section>
  );
}
