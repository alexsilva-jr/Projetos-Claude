import { useState } from 'react'
import {
  FactoryIcon,
  ChevronRightIcon,
  CalendarIcon,
  PackageIcon,
  UserIcon,
  ClipboardIcon,
  BarChart3Icon,
  RefreshCwIcon,
  PrinterIcon,
  MoreHorizontalIcon,
  TrendingUpIcon,
} from 'lucide-react'
import { FilterBar } from '../components/execution/FilterBar'
import { ActivityList } from '../components/execution/ActivityList'
import { ExecutionPanel } from '../components/execution/ExecutionPanel'
import { StatusFooter } from '../components/execution/StatusFooter'
import { StatusBadge } from '../components/execution/StatusBadge'
import { AlertBanner } from '../components/execution/AlertBanner'
const orderData = {
  numero: 'OP-2024-0847',
  produto: 'Válvula de Controle DN50 – Aço Inox 316L',
  codigo: 'VAL-DN50-316L-001',
  cliente: 'Petrobras S.A.',
  pedido: 'PED-2024-3291',
  quantidade: 50,
  quantidadeProduzida: 34,
  dataInicio: '02/03/2026',
  dataPrevista: '05/03/2026',
  prioridade: 'Crítica',
  responsavel: 'Eng. Ricardo Alves',
  status: 'em_andamento' as const,
  oee: 78.4,
  eficiencia: 82.1,
}
export function ProductionOrderExecution() {
  const [selectedActivityId, setSelectedActivityId] = useState<string>('A002')
  const progressPct = Math.round(
    (orderData.quantidadeProduzida / orderData.quantidade) * 100,
  )
  return (
    <div className="min-h-screen w-full bg-[#f8fafc] flex flex-col pb-12">
      {/* Top Header Bar */}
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
            <div className="flex items-start gap-4">
              {/* Order icon */}
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm shadow-blue-200">
                <ClipboardIcon className="w-5 h-5 text-white" />
              </div>

              <div>
                <div className="flex items-center gap-3">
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
                <div className="flex items-center gap-4 mt-1">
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
            <div className="flex items-center gap-3 flex-shrink-0">
              {/* KPI chips */}
              <div className="hidden lg:flex items-center gap-1.5">
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-50 rounded-lg border border-slate-200">
                  <span className="text-xs text-slate-500">Qtd. Prevista</span>
                  <span className="text-xs font-bold text-slate-800">
                    {orderData.quantidade} pç
                  </span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-green-50 rounded-lg border border-green-200">
                  <span className="text-xs text-green-600">Produzindo</span>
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
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-50 rounded-lg border border-slate-200">
                  <span className="text-xs text-slate-500">Eficiência</span>
                  <span className="text-xs font-bold text-slate-700">
                    {orderData.eficiencia}%
                  </span>
                </div>
              </div>

              <div className="w-px h-8 bg-slate-200 hidden lg:block" />

              {/* Action buttons */}
              <div className="flex items-center gap-1.5">
                <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors">
                  <RefreshCwIcon className="w-3.5 h-3.5" />
                  Atualizar
                </button>
                <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors">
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
            <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-700"
                style={{
                  width: `${progressPct}%`,
                }}
              />
            </div>
            <span className="text-xs font-semibold text-blue-600 w-12 text-right">
              {progressPct}%
            </span>
            <span className="text-xs text-slate-500">
              {orderData.quantidadeProduzida}/{orderData.quantidade} peças
            </span>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 px-6 pt-4 pb-4">
        {/* Top alerts */}
        <div className="mb-4 space-y-2">
          <AlertBanner
            type="warning"
            title="Atenção: Prazo de Entrega em Risco"
            message="Com o desvio atual de tempo, a ordem pode atrasar 2h30 em relação à data prevista de entrega. Avalie redistribuição de recursos."
          />
        </div>

        {/* Summary stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2 mb-4">
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm px-3 py-2">
            <p className="text-xs text-slate-500 mb-0.5">Atividades</p>
            <p className="text-base font-bold text-slate-800">9</p>
            <p className="text-xs text-slate-400">Total</p>
          </div>
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm px-3 py-2">
            <p className="text-xs text-slate-500 mb-0.5">Concluídas</p>
            <p className="text-base font-bold text-green-600">1</p>
            <p className="text-xs text-slate-400">11% do total</p>
          </div>
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm px-3 py-2">
            <p className="text-xs text-slate-500 mb-0.5">Em Andamento</p>
            <p className="text-base font-bold text-blue-600">1</p>
            <p className="text-xs text-slate-400">Usinagem CNC</p>
          </div>
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm px-3 py-2">
            <p className="text-xs text-slate-500 mb-0.5">Pendentes</p>
            <p className="text-base font-bold text-amber-600">7</p>
            <p className="text-xs text-slate-400">Aguardando</p>
          </div>
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm px-3 py-2">
            <p className="text-xs text-slate-500 mb-0.5">Desvio Médio</p>
            <p className="text-base font-bold text-red-600">+11.7%</p>
            <p className="text-xs text-slate-400">Acima do plano</p>
          </div>
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm px-3 py-2">
            <p className="text-xs text-slate-500 mb-0.5">Tempo Total</p>
            <p className="text-base font-bold text-slate-800">9h30</p>
            <p className="text-xs text-slate-400">Planejado</p>
          </div>
        </div>

        {/* Filter bar */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm px-4 py-3 mb-4">
          <FilterBar />
        </div>

        {/* Two-column layout */}
        <div
          className="flex gap-4"
          style={{
            height: 'calc(100vh - 420px)',
            minHeight: '500px',
          }}
        >
          {/* Left: Activity List (60%) */}
          <div
            className="flex flex-col"
            style={{
              flex: '0 0 60%',
            }}
          >
            <div className="flex items-center justify-between mb-2.5">
              <h2 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <BarChart3Icon className="w-4 h-4 text-slate-500" />
                Lista de Atividades
              </h2>
              <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-md">
                Clique para selecionar
              </span>
            </div>
            <div className="flex-1 overflow-hidden">
              <ActivityList
                onSelectActivity={(activity) =>
                  setSelectedActivityId(activity.id)
                }
                selectedId={selectedActivityId}
              />
            </div>
          </div>

          {/* Right: Execution Panel (40%) */}
          <div
            className="flex flex-col"
            style={{
              flex: '0 0 40%',
            }}
          >
            <div className="flex items-center justify-between mb-2.5">
              <h2 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <TrendingUpIcon className="w-4 h-4 text-slate-500" />
                Painel de Execução
              </h2>
              <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded-md font-medium">
                OP-0847-020
              </span>
            </div>
            <div className="flex-1 overflow-hidden">
              <ExecutionPanel />
            </div>
          </div>
        </div>
      </main>

      {/* Fixed footer */}
      <StatusFooter />
    </div>
  )
}
