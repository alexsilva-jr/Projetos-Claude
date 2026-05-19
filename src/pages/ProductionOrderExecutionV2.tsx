import { useState } from 'react'
import {
  FactoryIcon,
  ChevronRightIcon,
  CalendarIcon,
  PackageIcon,
  UserIcon,
  ClipboardIcon,
  RefreshCwIcon,
  PrinterIcon,
  MoreHorizontalIcon,
  SearchIcon,
  ChevronDownIcon,
  FilterIcon,
  XIcon,
  BarChart3Icon,
  CheckCircleIcon,
  AlertCircleIcon,
  TrendingDownIcon,
  LayersIcon,
  TimerIcon,
} from 'lucide-react'
import { StatusBadge } from '../components/execution/StatusBadge'
import { StatusFooter } from '../components/execution/StatusFooter'
import { AlertBanner } from '../components/execution/AlertBanner'
import { ActivityTable } from '../components/execution/ActivityTable'
const orderData = {
  numero: 'OP-2024-0847',
  produto: 'Válvula de Controle DN50 – Aço Inox 316L',
  codigo: 'VAL-DN50-316L-001',
  cliente: 'Petrobras S.A.',
  pedido: 'PED-2024-3291',
  quantidade: 50,
  quantidadeProduzida: 34,
  quantidadePerda: 2,
  dataInicio: '02/03/2026',
  dataPrevista: '05/03/2026',
  prioridade: 'Crítica',
  responsavel: 'Eng. Ricardo Alves',
  status: 'em_andamento' as const,
  oee: 78.4,
  eficiencia: 82.1,
}
interface FilterState {
  search: string
  status: string
  setor: string
  prioridade: string
  periodo: string
}
const statusOptions = [
  'Todos',
  'Em Andamento',
  'Pendente',
  'Concluído',
  'Pausado',
  'Atrasado',
  'Aguardando',
]
const setorOptions = [
  'Todos os Setores',
  'Usinagem CNC',
  'Montagem',
  'Inspeção',
  'Acabamento',
  'Expedição',
]
const prioridadeOptions = ['Todas', 'Crítica', 'Alta', 'Normal', 'Baixa']
export function ProductionOrderExecutionV2() {
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    status: 'Todos',
    setor: 'Todos os Setores',
    prioridade: 'Todas',
    periodo: '',
  })
  const saldo =
    orderData.quantidade -
    orderData.quantidadeProduzida -
    orderData.quantidadePerda
  const progressPct = Math.round(
    (orderData.quantidadeProduzida / orderData.quantidade) * 100,
  )
  const hasActiveFilters =
    filters.search !== '' ||
    filters.status !== 'Todos' ||
    filters.setor !== 'Todos os Setores' ||
    filters.prioridade !== 'Todas' ||
    filters.periodo !== ''
  const resetFilters = () =>
    setFilters({
      search: '',
      status: 'Todos',
      setor: 'Todos os Setores',
      prioridade: 'Todas',
      periodo: '',
    })
  const updateFilter = (key: keyof FilterState, value: string) =>
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }))
  return (
    <div className="min-h-screen w-full bg-[#f1f5f9] flex flex-col pb-12">
      {/* ─── Sticky Header ─── */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-40">
        <div className="px-6 py-3">
          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
            <FactoryIcon className="w-3.5 h-3.5" />
            <span>Produção</span>
            <ChevronRightIcon className="w-3 h-3" />
            <span>Ordens de Produção</span>
            <ChevronRightIcon className="w-3 h-3" />
            <span className="text-slate-800 font-semibold">Execução</span>
            <ChevronRightIcon className="w-3 h-3" />
            <span className="text-blue-600 font-semibold">
              {orderData.numero}
            </span>
          </div>

          {/* Main header row */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm shadow-blue-200">
                <ClipboardIcon className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h1 className="text-lg font-bold text-slate-900 leading-tight">
                    {orderData.numero}
                  </h1>
                  <StatusBadge status={orderData.status} />
                  <span className="text-xs px-2 py-0.5 bg-red-100 text-red-700 border border-red-200 rounded-full font-semibold">
                    {orderData.prioridade}
                  </span>
                </div>
                <p className="text-sm text-slate-600 mt-0.5">
                  {orderData.produto}
                </p>
                <div className="flex items-center gap-4 mt-1 flex-wrap">
                  <span className="flex items-center gap-1 text-xs text-slate-500">
                    <UserIcon className="w-3 h-3" />
                    {orderData.cliente}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-slate-500">
                    <PackageIcon className="w-3 h-3" />
                    Pedido {orderData.pedido}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-slate-500">
                    <CalendarIcon className="w-3 h-3" />
                    Entrega: {orderData.dataPrevista}
                  </span>
                </div>
              </div>
            </div>

            {/* KPI chips + actions */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <div className="hidden lg:flex items-center gap-1.5">
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-50 rounded-lg border border-slate-200">
                  <span className="text-xs text-slate-500">Previsto</span>
                  <span className="text-xs font-bold text-slate-800">
                    {orderData.quantidade} pç
                  </span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-green-50 rounded-lg border border-green-200">
                  <span className="text-xs text-green-600">Produzido</span>
                  <span className="text-xs font-bold text-green-700">
                    {orderData.quantidadeProduzida} pç
                  </span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 rounded-lg border border-blue-200">
                  <span className="text-xs text-blue-600">OEE</span>
                  <span className="text-xs font-bold text-blue-700">
                    {orderData.oee}%
                  </span>
                </div>
              </div>

              <div className="w-px h-7 bg-slate-200 hidden lg:block" />

              <div className="flex items-center gap-1">
                <button className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors">
                  <RefreshCwIcon className="w-3.5 h-3.5" />
                  Atualizar
                </button>
                <button className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors">
                  <PrinterIcon className="w-3.5 h-3.5" />
                  Imprimir
                </button>
                <button className="p-1.5 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">
                  <MoreHorizontalIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-3 flex items-center gap-3">
            <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-700"
                style={{
                  width: `${progressPct}%`,
                }}
              />
            </div>
            <span className="text-xs font-semibold text-blue-600">
              {progressPct}%
            </span>
            <span className="text-xs text-slate-500">
              {orderData.quantidadeProduzida}/{orderData.quantidade} peças
            </span>
          </div>
        </div>
      </header>

      {/* ─── Main content ─── */}
      <main className="flex-1 px-6 pt-4 pb-4 space-y-4">
        {/* Alert */}
        <AlertBanner
          type="warning"
          title="Atenção: Prazo de Entrega em Risco"
          message="Com o desvio atual de tempo, a ordem pode atrasar 2h30 em relação à data prevista. Avalie redistribuição de recursos."
        />

        {/* ─── Filters ─── */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm px-4 py-3">
          <div className="flex items-center gap-2 flex-wrap">
            {/* Search */}
            <div className="relative flex-1 min-w-[180px] max-w-xs">
              <SearchIcon className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Nº da OP ou atividade..."
                value={filters.search}
                onChange={(e) => updateFilter('search', e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 placeholder-slate-400 text-slate-700"
              />
            </div>

            <div className="w-px h-6 bg-slate-200 hidden sm:block" />

            {/* Status */}
            <div className="relative">
              <select
                value={filters.status}
                onChange={(e) => updateFilter('status', e.target.value)}
                className="appearance-none pl-3 pr-7 py-1.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-slate-700 cursor-pointer"
              >
                {statusOptions.map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>
              <ChevronDownIcon className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400 pointer-events-none" />
            </div>

            {/* Setor */}
            <div className="relative">
              <select
                value={filters.setor}
                onChange={(e) => updateFilter('setor', e.target.value)}
                className="appearance-none pl-3 pr-7 py-1.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-slate-700 cursor-pointer"
              >
                {setorOptions.map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>
              <ChevronDownIcon className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400 pointer-events-none" />
            </div>

            {/* Prioridade */}
            <div className="relative">
              <select
                value={filters.prioridade}
                onChange={(e) => updateFilter('prioridade', e.target.value)}
                className="appearance-none pl-3 pr-7 py-1.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-slate-700 cursor-pointer"
              >
                {prioridadeOptions.map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>
              <ChevronDownIcon className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400 pointer-events-none" />
            </div>

            {/* Período */}
            <div className="flex items-center gap-1.5">
              <input
                type="date"
                value={filters.periodo}
                onChange={(e) => updateFilter('periodo', e.target.value)}
                className="px-2.5 py-1.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-slate-700"
              />
            </div>

            {/* Buscar button */}
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors">
              <SearchIcon className="w-3.5 h-3.5" />
              Buscar
            </button>

            {/* Clear */}
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              >
                <XIcon className="w-3 h-3" />
                Limpar
              </button>
            )}

            <div className="ml-auto flex items-center gap-1.5 text-xs text-slate-500">
              <FilterIcon className="w-3 h-3" />
              <span>9 atividades</span>
            </div>
          </div>
        </div>

        {/* ─── KPI Cards ─── */}
        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2">
          {/* Atividades */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm px-3 py-2 flex flex-col">
            <div className="flex items-center gap-1.5 mb-1">
              <LayersIcon className="w-3 h-3 text-slate-400" />
              <span className="text-xs text-slate-500 truncate">
                Atividades
              </span>
            </div>
            <p className="text-lg font-bold text-slate-800 leading-none">9</p>
            <p className="text-xs text-slate-400 mt-0.5">Total</p>
          </div>

          {/* Concluídas */}
          <div className="bg-green-50 rounded-lg border border-green-200 shadow-sm px-3 py-2 flex flex-col">
            <div className="flex items-center gap-1.5 mb-1">
              <CheckCircleIcon className="w-3 h-3 text-green-500" />
              <span className="text-xs text-green-600 truncate">
                Concluídas
              </span>
            </div>
            <p className="text-lg font-bold text-green-700 leading-none">1</p>
            <p className="text-xs text-green-500 mt-0.5">11%</p>
          </div>

          {/* Em Andamento */}
          <div className="bg-blue-50 rounded-lg border border-blue-200 shadow-sm px-3 py-2 flex flex-col">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse flex-shrink-0" />
              <span className="text-xs text-blue-600 truncate">
                Em Andamento
              </span>
            </div>
            <p className="text-lg font-bold text-blue-700 leading-none">1</p>
            <p className="text-xs text-blue-500 mt-0.5">Usinagem</p>
          </div>

          {/* Pendentes */}
          <div className="bg-amber-50 rounded-lg border border-amber-200 shadow-sm px-3 py-2 flex flex-col">
            <div className="flex items-center gap-1.5 mb-1">
              <AlertCircleIcon className="w-3 h-3 text-amber-500" />
              <span className="text-xs text-amber-600 truncate">Pendentes</span>
            </div>
            <p className="text-lg font-bold text-amber-700 leading-none">5</p>
            <p className="text-xs text-amber-500 mt-0.5">Aguardando</p>
          </div>

          {/* Qtd. Prevista */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm px-3 py-2 flex flex-col">
            <div className="flex items-center gap-1.5 mb-1">
              <PackageIcon className="w-3 h-3 text-slate-400" />
              <span className="text-xs text-slate-500 truncate">
                Qtd. Prevista
              </span>
            </div>
            <p className="text-lg font-bold text-slate-800 leading-none">
              {orderData.quantidade}
            </p>
            <p className="text-xs text-slate-400 mt-0.5">peças</p>
          </div>

          {/* Qtd. Produzida (Boas) */}
          <div className="bg-green-50 rounded-lg border border-green-200 shadow-sm px-3 py-2 flex flex-col">
            <div className="flex items-center gap-1.5 mb-1">
              <CheckCircleIcon className="w-3 h-3 text-green-500" />
              <span className="text-xs text-green-600 truncate">
                Produzidas
              </span>
            </div>
            <p className="text-lg font-bold text-green-700 leading-none">
              {orderData.quantidadeProduzida}
            </p>
            <p className="text-xs text-green-500 mt-0.5">peças boas</p>
          </div>

          {/* Qtd. Perda */}
          <div className="bg-red-50 rounded-lg border border-red-200 shadow-sm px-3 py-2 flex flex-col">
            <div className="flex items-center gap-1.5 mb-1">
              <TrendingDownIcon className="w-3 h-3 text-red-500" />
              <span className="text-xs text-red-600 truncate">Perda</span>
            </div>
            <p className="text-lg font-bold text-red-700 leading-none">
              {orderData.quantidadePerda}
            </p>
            <p className="text-xs text-red-500 mt-0.5">refugo</p>
          </div>

          {/* Saldo a Produzir */}
          <div className="bg-orange-50 rounded-lg border border-orange-200 shadow-sm px-3 py-2 flex flex-col">
            <div className="flex items-center gap-1.5 mb-1">
              <BarChart3Icon className="w-3 h-3 text-orange-500" />
              <span className="text-xs text-orange-600 truncate">Saldo</span>
            </div>
            <p className="text-lg font-bold text-orange-700 leading-none">
              {saldo}
            </p>
            <p className="text-xs text-orange-500 mt-0.5">a produzir</p>
          </div>

          {/* Tempo Total */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm px-3 py-2 flex flex-col">
            <div className="flex items-center gap-1.5 mb-1">
              <TimerIcon className="w-3 h-3 text-slate-400" />
              <span className="text-xs text-slate-500 truncate">
                Tempo Total
              </span>
            </div>
            <p className="text-lg font-bold text-slate-800 leading-none">
              9h30
            </p>
            <p className="text-xs text-slate-400 mt-0.5">planejado</p>
          </div>
        </div>

        {/* ─── Activity Table (full width) ─── */}
        <ActivityTable />
      </main>

      {/* Fixed footer */}
      <StatusFooter />
    </div>
  )
}
