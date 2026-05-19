import { useState } from 'react'
import {
  ClipboardListIcon,
  TimerIcon,
  BarChart2Icon,
  FileTextIcon,
  CheckCircleIcon,
  AlertCircleIcon,
  UserIcon,
  CpuIcon,
  CalendarIcon,
  ChevronDownIcon,
  SendIcon,
  PaperclipIcon,
} from 'lucide-react'
import { CircularTimer } from './CircularTimer'
import { DeviationIndicators } from './DeviationIndicators'
import { AlertBanner } from './AlertBanner'
import { StatusBadge } from './StatusBadge'
type TabId = 'execucao' | 'desvios' | 'checklist' | 'apontamento'
const tabs: {
  id: TabId
  label: string
  icon: React.ElementType
}[] = [
  {
    id: 'execucao',
    label: 'Execução',
    icon: TimerIcon,
  },
  {
    id: 'desvios',
    label: 'Desvios',
    icon: BarChart2Icon,
  },
  {
    id: 'checklist',
    label: 'Checklist',
    icon: ClipboardListIcon,
  },
  {
    id: 'apontamento',
    label: 'Apontamento',
    icon: FileTextIcon,
  },
]
const checklistItems = [
  {
    id: 1,
    label: 'Verificar ferramental e fixação da peça',
    done: true,
  },
  {
    id: 2,
    label: 'Confirmar parâmetros de corte no CNC',
    done: true,
  },
  {
    id: 3,
    label: 'Verificar nível de fluido refrigerante',
    done: true,
  },
  {
    id: 4,
    label: 'Medir primeira peça (first article)',
    done: false,
  },
  {
    id: 5,
    label: 'Registrar número de série da peça',
    done: false,
  },
  {
    id: 6,
    label: 'Verificar tolerâncias dimensionais',
    done: false,
  },
  {
    id: 7,
    label: 'Assinar folha de processo',
    done: false,
  },
]
export function ExecutionPanel() {
  const [activeTab, setActiveTab] = useState<TabId>('execucao')
  const [checklist, setChecklist] = useState(checklistItems)
  const [apontamento, setApontamento] = useState('')
  const [qtdProduzida, setQtdProduzida] = useState('0')
  const [qtdRejeitada, setQtdRejeitada] = useState('0')
  const toggleCheck = (id: number) => {
    setChecklist((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              done: !item.done,
            }
          : item,
      ),
    )
  }
  const completedCount = checklist.filter((i) => i.done).length
  return (
    <div className="flex flex-col h-full bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Panel Header */}
      <div className="px-5 py-4 border-b border-slate-100 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-blue-200 text-xs font-medium uppercase tracking-wider">
              Atividade Ativa
            </p>
            <h3 className="text-white font-semibold text-sm mt-0.5 leading-snug">
              Usinagem do Corpo da Válvula DN50
            </h3>
            <p className="text-blue-300 text-xs mt-1 font-mono">
              OP-0847-020 · CNC-03
            </p>
          </div>
          <StatusBadge status="em_andamento" size="sm" />
        </div>

        {/* Quick info row */}
        <div className="flex items-center gap-4 mt-3">
          <div className="flex items-center gap-1.5 text-blue-200 text-xs">
            <UserIcon className="w-3 h-3" />
            <span>Carlos Mendes</span>
          </div>
          <div className="flex items-center gap-1.5 text-blue-200 text-xs">
            <CpuIcon className="w-3 h-3" />
            <span>CNC-03 · Usinagem</span>
          </div>
          <div className="flex items-center gap-1.5 text-blue-200 text-xs">
            <CalendarIcon className="w-3 h-3" />
            <span>07:30 – 09:30</span>
          </div>
        </div>
      </div>

      {/* Alerts */}
      <div className="px-4 pt-3 space-y-2">
        <AlertBanner
          type="warning"
          title="Desvio de Tempo Detectado"
          message="Atividade com 11,7% acima do tempo planejado. Verifique o processo."
        />
        <AlertBanner
          type="error"
          title="Consumo de Material Elevado"
          message="Aço Inox 316L: consumo 5,6% acima do previsto (13,2 kg vs 12,5 kg planejado)."
        />
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-100 mt-3 px-4">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium border-b-2 transition-colors -mb-px ${isActive ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
              {tab.id === 'checklist' && (
                <span
                  className={`ml-0.5 text-xs px-1.5 py-0.5 rounded-full font-semibold ${isActive ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'}`}
                >
                  {completedCount}/{checklist.length}
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-auto">
        {/* Execução Tab */}
        {activeTab === 'execucao' && (
          <div className="p-5 space-y-5">
            <CircularTimer plannedSeconds={7200} initialElapsed={4896} />

            {/* Quantity inputs */}
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1.5">
                  Qtd. Produzida
                </label>
                <input
                  type="number"
                  value={qtdProduzida}
                  onChange={(e) => setQtdProduzida(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-slate-700 font-semibold"
                  min="0"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1.5">
                  Qtd. Rejeitada
                </label>
                <input
                  type="number"
                  value={qtdRejeitada}
                  onChange={(e) => setQtdRejeitada(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-slate-700 font-semibold"
                  min="0"
                />
              </div>
            </div>

            {/* Action buttons */}
            <div className="space-y-2">
              <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-lg transition-colors shadow-sm shadow-green-200">
                <CheckCircleIcon className="w-4 h-4" />
                Concluir Atividade
              </button>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium rounded-lg transition-colors">
                <AlertCircleIcon className="w-4 h-4 text-amber-500" />
                Registrar Ocorrência
              </button>
            </div>
          </div>
        )}

        {/* Desvios Tab */}
        {activeTab === 'desvios' && (
          <div className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-semibold text-slate-700">
                Indicadores de Desvio
              </h4>
              <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-md">
                Atualizado agora
              </span>
            </div>
            <DeviationIndicators />
          </div>
        )}

        {/* Checklist Tab */}
        {activeTab === 'checklist' && (
          <div className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-semibold text-slate-700">
                Checklist de Processo
              </h4>
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-24 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-500 rounded-full transition-all duration-500"
                    style={{
                      width: `${(completedCount / checklist.length) * 100}%`,
                    }}
                  />
                </div>
                <span className="text-xs text-slate-500">
                  {completedCount}/{checklist.length}
                </span>
              </div>
            </div>
            <div className="space-y-2">
              {checklist.map((item) => (
                <label
                  key={item.id}
                  className={`flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-colors ${item.done ? 'bg-green-50' : 'bg-slate-50 hover:bg-slate-100'}`}
                >
                  <input
                    type="checkbox"
                    checked={item.done}
                    onChange={() => toggleCheck(item.id)}
                    className="mt-0.5 w-4 h-4 rounded border-slate-300 text-green-600 focus:ring-green-500 cursor-pointer"
                  />
                  <span
                    className={`text-sm leading-snug ${item.done ? 'text-green-700 line-through' : 'text-slate-700'}`}
                  >
                    {item.label}
                  </span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Apontamento Tab */}
        {activeTab === 'apontamento' && (
          <div className="p-5 space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">
                Tipo de Ocorrência
              </label>
              <div className="relative">
                <select className="w-full appearance-none pl-3 pr-8 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-slate-700 bg-white">
                  <option>Apontamento de Produção</option>
                  <option>Parada de Máquina</option>
                  <option>Retrabalho</option>
                  <option>Falta de Material</option>
                  <option>Problema de Qualidade</option>
                  <option>Manutenção Corretiva</option>
                </select>
                <ChevronDownIcon className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1.5">
                  Início
                </label>
                <input
                  type="time"
                  defaultValue="07:30"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-slate-700"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1.5">
                  Fim
                </label>
                <input
                  type="time"
                  defaultValue="09:42"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-slate-700"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">
                Observações
              </label>
              <textarea
                value={apontamento}
                onChange={(e) => setApontamento(e.target.value)}
                placeholder="Descreva a ocorrência ou apontamento..."
                rows={4}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-slate-700 resize-none placeholder-slate-400"
              />
            </div>

            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-colors">
                <SendIcon className="w-4 h-4" />
                Registrar
              </button>
              <button className="flex items-center justify-center gap-1.5 px-3 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-sm font-medium rounded-lg transition-colors">
                <PaperclipIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
