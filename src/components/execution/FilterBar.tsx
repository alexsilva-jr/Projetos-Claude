import { useState } from 'react'
import { SearchIcon, FilterIcon, RefreshCwIcon, ChevronDownIcon } from 'lucide-react'

interface FilterBarProps { onFilterChange?: (filters: FilterState) => void }
interface FilterState { search: string; status: string; setor: string; prioridade: string }

const statusOptions = ['Todos', 'Em Andamento', 'Pendente', 'Concluído', 'Pausado', 'Atrasado']
const setorOptions = ['Todos os Setores', 'Usinagem CNC', 'Montagem', 'Inspeção', 'Acabamento', 'Expedição']
const prioridadeOptions = ['Todas', 'Crítica', 'Alta', 'Normal', 'Baixa']

export function FilterBar({ onFilterChange }: FilterBarProps) {
  const [filters, setFilters] = useState<FilterState>({ search: '', status: 'Todos', setor: 'Todos os Setores', prioridade: 'Todas' })
  const updateFilter = (key: keyof FilterState, value: string) => {
    const next = { ...filters, [key]: value }
    setFilters(next)
    onFilterChange?.(next)
  }
  const handleReset = () => {
    const reset: FilterState = { search: '', status: 'Todos', setor: 'Todos os Setores', prioridade: 'Todas' }
    setFilters(reset)
    onFilterChange?.(reset)
  }
  const hasActiveFilters = filters.search !== '' || filters.status !== 'Todos' || filters.setor !== 'Todos os Setores' || filters.prioridade !== 'Todas'
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <div className="relative flex-1 min-w-[180px] max-w-xs">
        <SearchIcon className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
        <input type="text" placeholder="Buscar atividade..." value={filters.search} onChange={e => updateFilter('search', e.target.value)} className="w-full pl-8 pr-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 placeholder-slate-400 text-slate-700" />
      </div>
      <div className="w-px h-6 bg-slate-200 hidden sm:block" />
      {[{ key: 'status' as const, options: statusOptions }, { key: 'setor' as const, options: setorOptions }, { key: 'prioridade' as const, options: prioridadeOptions }].map(({ key, options }) => (
        <div key={key} className="relative">
          <select value={filters[key]} onChange={e => updateFilter(key, e.target.value)} className="appearance-none pl-3 pr-7 py-1.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-slate-700 cursor-pointer">
            {options.map(opt => <option key={opt}>{opt}</option>)}
          </select>
          <ChevronDownIcon className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400 pointer-events-none" />
        </div>
      ))}
      {hasActiveFilters && (
        <button onClick={handleReset} className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors">
          <RefreshCwIcon className="w-3 h-3" />Limpar
        </button>
      )}
      <div className="ml-auto flex items-center gap-1.5 text-xs text-slate-500">
        <FilterIcon className="w-3 h-3" /><span>9 atividades</span>
      </div>
    </div>
  )
}
