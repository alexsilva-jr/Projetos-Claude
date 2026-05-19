import { useState } from 'react'
import {
  ChevronRightIcon,
  ClockIcon,
  UserIcon,
  WrenchIcon,
  CheckSquareIcon,
  FlaskConicalIcon,
  PackageIcon,
  TruckIcon,
} from 'lucide-react'
import { StatusBadge } from './StatusBadge'
type ActivityStatus =
  | 'em_andamento'
  | 'pendente'
  | 'concluido'
  | 'pausado'
  | 'atrasado'
  | 'aguardando'
type PriorityLevel = 'critica' | 'alta' | 'normal' | 'baixa'
interface Activity {
  id: string
  seq: number
  codigo: string
  descricao: string
  produto: string
  codigoProduto: string
  setor: string
  responsavel: string
  status: ActivityStatus
  prioridade: PriorityLevel
  prevInicio: string
  prevFim: string
  tempoPlaneado: number
  tempoReal: number
  progresso: number
  maquina: string
  icon: React.ElementType
}
const activities: Activity[] = [
  {
    id: 'A001',
    seq: 10,
    codigo: 'OP-0847-010',
    descricao: 'Setup e Preparação da Máquina CNC',
    produto: 'Válvula de Controle DN50',
    codigoProduto: 'VAL-DN50-316L-001',
    setor: 'Usinagem CNC',
    responsavel: 'Carlos Mendes',
    status: 'concluido',
    prioridade: 'alta',
    prevInicio: '07:00',
    prevFim: '07:30',
    tempoPlaneado: 30,
    tempoReal: 38,
    progresso: 100,
    maquina: 'CNC-03',
    icon: WrenchIcon,
  },
  {
    id: 'A002',
    seq: 20,
    codigo: 'OP-0847-020',
    descricao: 'Usinagem do Corpo da Válvula DN50',
    produto: 'Válvula de Controle DN50',
    codigoProduto: 'VAL-DN50-316L-001',
    setor: 'Usinagem CNC',
    responsavel: 'Carlos Mendes',
    status: 'em_andamento',
    prioridade: 'critica',
    prevInicio: '07:30',
    prevFim: '09:30',
    tempoPlaneado: 120,
    tempoReal: 134,
    progresso: 68,
    maquina: 'CNC-03',
    icon: WrenchIcon,
  },
  {
    id: 'A003',
    seq: 30,
    codigo: 'OP-0847-030',
    descricao: 'Inspeção Dimensional Intermediária',
    produto: 'Válvula de Controle DN50',
    codigoProduto: 'VAL-DN50-316L-001',
    setor: 'Inspeção',
    responsavel: 'Ana Paula Costa',
    status: 'aguardando',
    prioridade: 'alta',
    prevInicio: '09:30',
    prevFim: '10:00',
    tempoPlaneado: 30,
    tempoReal: 0,
    progresso: 0,
    maquina: 'CMM-01',
    icon: CheckSquareIcon,
  },
  {
    id: 'A004',
    seq: 40,
    codigo: 'OP-0847-040',
    descricao: 'Torneamento do Eixo e Flange',
    produto: 'Eixo Flange DN50',
    codigoProduto: 'EXO-FL-DN50-002',
    setor: 'Usinagem CNC',
    responsavel: 'Roberto Silva',
    status: 'pendente',
    prioridade: 'normal',
    prevInicio: '10:00',
    prevFim: '11:30',
    tempoPlaneado: 90,
    tempoReal: 0,
    progresso: 0,
    maquina: 'TORN-02',
    icon: WrenchIcon,
  },
  {
    id: 'A005',
    seq: 50,
    codigo: 'OP-0847-050',
    descricao: 'Tratamento Superficial e Jateamento',
    produto: 'Válvula de Controle DN50',
    codigoProduto: 'VAL-DN50-316L-001',
    setor: 'Acabamento',
    responsavel: 'Marcos Oliveira',
    status: 'pendente',
    prioridade: 'normal',
    prevInicio: '11:30',
    prevFim: '12:30',
    tempoPlaneado: 60,
    tempoReal: 0,
    progresso: 0,
    maquina: 'JAT-01',
    icon: FlaskConicalIcon,
  },
  {
    id: 'A006',
    seq: 60,
    codigo: 'OP-0847-060',
    descricao: 'Montagem do Conjunto Válvula',
    produto: 'Conjunto Válvula DN50',
    codigoProduto: 'CONJ-VAL-DN50-003',
    setor: 'Montagem',
    responsavel: 'Fernanda Lima',
    status: 'pendente',
    prioridade: 'alta',
    prevInicio: '13:00',
    prevFim: '14:30',
    tempoPlaneado: 90,
    tempoReal: 0,
    progresso: 0,
    maquina: 'MONT-02',
    icon: PackageIcon,
  },
  {
    id: 'A007',
    seq: 70,
    codigo: 'OP-0847-070',
    descricao: 'Teste de Pressão e Estanqueidade',
    produto: 'Conjunto Válvula DN50',
    codigoProduto: 'CONJ-VAL-DN50-003',
    setor: 'Inspeção',
    responsavel: 'Ana Paula Costa',
    status: 'pendente',
    prioridade: 'critica',
    prevInicio: '14:30',
    prevFim: '15:30',
    tempoPlaneado: 60,
    tempoReal: 0,
    progresso: 0,
    maquina: 'TESTE-01',
    icon: FlaskConicalIcon,
  },
  {
    id: 'A008',
    seq: 80,
    codigo: 'OP-0847-080',
    descricao: 'Inspeção Final e Certificação',
    produto: 'Válvula de Controle DN50',
    codigoProduto: 'VAL-DN50-316L-001',
    setor: 'Inspeção',
    responsavel: 'Ana Paula Costa',
    status: 'pendente',
    prioridade: 'alta',
    prevInicio: '15:30',
    prevFim: '16:00',
    tempoPlaneado: 30,
    tempoReal: 0,
    progresso: 0,
    maquina: 'CMM-01',
    icon: CheckSquareIcon,
  },
  {
    id: 'A009',
    seq: 90,
    codigo: 'OP-0847-090',
    descricao: 'Embalagem e Etiquetagem',
    produto: 'Válvula de Controle DN50',
    codigoProduto: 'VAL-DN50-316L-001',
    setor: 'Expedição',
    responsavel: 'João Santos',
    status: 'pendente',
    prioridade: 'baixa',
    prevInicio: '16:00',
    prevFim: '16:30',
    tempoPlaneado: 30,
    tempoReal: 0,
    progresso: 0,
    maquina: 'EMB-01',
    icon: TruckIcon,
  },
]
const priorityConfig: Record<
  PriorityLevel,
  {
    label: string
    className: string
  }
> = {
  critica: {
    label: 'Crítica',
    className: 'bg-red-100 text-red-700 border border-red-200',
  },
  alta: {
    label: 'Alta',
    className: 'bg-orange-100 text-orange-700 border border-orange-200',
  },
  normal: {
    label: 'Normal',
    className: 'bg-slate-100 text-slate-600 border border-slate-200',
  },
  baixa: {
    label: 'Baixa',
    className: 'bg-teal-100 text-teal-700 border border-teal-200',
  },
}
interface ActivityListProps {
  onSelectActivity?: (activity: Activity) => void
  selectedId?: string
}
export function ActivityList({
  onSelectActivity,
  selectedId,
}: ActivityListProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  return (
    <div className="flex flex-col h-full">
      {/* Table wrapper with fixed header */}
      <div className="flex-1 overflow-hidden rounded-lg border border-slate-200">
        <div className="overflow-auto h-full">
          <table className="w-full text-sm border-collapse">
            <thead className="sticky top-0 z-10">
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-slate-500 uppercase tracking-wider w-10">
                  Seq
                </th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Atividade
                </th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-slate-500 uppercase tracking-wider w-28 hidden lg:table-cell">
                  Setor
                </th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-slate-500 uppercase tracking-wider w-20 hidden xl:table-cell">
                  Horário
                </th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-slate-500 uppercase tracking-wider w-24">
                  Status
                </th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-slate-500 uppercase tracking-wider w-16 hidden md:table-cell">
                  Prior.
                </th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-slate-500 uppercase tracking-wider w-28">
                  Progresso
                </th>
                <th className="w-8" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {activities.map((activity) => {
                const isSelected = selectedId === activity.id
                const isHovered = hoveredId === activity.id
                const IconComp = activity.icon
                const priority = priorityConfig[activity.prioridade]
                return (
                  <tr
                    key={activity.id}
                    onClick={() => onSelectActivity?.(activity)}
                    onMouseEnter={() => setHoveredId(activity.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className={`cursor-pointer transition-colors ${isSelected ? 'bg-blue-50 border-l-2 border-l-blue-500' : isHovered ? 'bg-slate-50' : 'bg-white'}`}
                  >
                    {/* Seq */}
                    <td className="px-3 py-3">
                      <span className="text-xs font-mono text-slate-400 font-medium">
                        {String(activity.seq).padStart(2, '0')}
                      </span>
                    </td>

                    {/* Atividade */}
                    <td className="px-3 py-3">
                      <div className="flex items-start gap-2.5">
                        <div
                          className={`w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5 ${activity.status === 'em_andamento' ? 'bg-blue-100' : activity.status === 'concluido' ? 'bg-green-100' : 'bg-slate-100'}`}
                        >
                          <IconComp
                            className={`w-3.5 h-3.5 ${activity.status === 'em_andamento' ? 'text-blue-600' : activity.status === 'concluido' ? 'text-green-600' : 'text-slate-500'}`}
                          />
                        </div>
                        <div>
                          <p
                            className={`font-medium leading-tight ${isSelected ? 'text-blue-700' : 'text-slate-800'}`}
                          >
                            {activity.descricao}
                          </p>
                          <p className="text-xs text-slate-400 mt-0.5 font-mono">
                            {activity.codigo}
                          </p>
                          <div className="flex items-center gap-1 mt-0.5">
                            <PackageIcon className="w-3 h-3 text-slate-300 flex-shrink-0" />
                            <span className="text-xs text-slate-500 leading-tight">
                              {activity.produto}
                            </span>
                            <span className="text-xs text-slate-300 font-mono">
                              · {activity.codigoProduto}
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Setor */}
                    <td className="px-3 py-3 hidden lg:table-cell">
                      <div className="flex items-center gap-1.5">
                        <UserIcon className="w-3 h-3 text-slate-400 flex-shrink-0" />
                        <div>
                          <p className="text-xs text-slate-600 font-medium leading-tight">
                            {activity.setor}
                          </p>
                          <p className="text-xs text-slate-400">
                            {activity.responsavel.split(' ')[0]}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Horário */}
                    <td className="px-3 py-3 hidden xl:table-cell">
                      <div className="flex items-center gap-1 text-xs text-slate-500">
                        <ClockIcon className="w-3 h-3 flex-shrink-0" />
                        <span>
                          {activity.prevInicio}–{activity.prevFim}
                        </span>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="px-3 py-3">
                      <StatusBadge status={activity.status} size="sm" />
                    </td>

                    {/* Prioridade */}
                    <td className="px-3 py-3 hidden md:table-cell">
                      <span
                        className={`text-xs px-1.5 py-0.5 rounded font-medium ${priority.className}`}
                      >
                        {priority.label}
                      </span>
                    </td>

                    {/* Progresso */}
                    <td className="px-3 py-3">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-slate-500">
                            {activity.progresso}%
                          </span>
                          {activity.tempoReal > 0 && (
                            <span
                              className={`text-xs font-medium ${activity.tempoReal > activity.tempoPlaneado ? 'text-red-500' : 'text-green-500'}`}
                            >
                              {activity.tempoReal}m
                            </span>
                          )}
                        </div>
                        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden w-20">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${activity.status === 'concluido' ? 'bg-green-500' : activity.status === 'em_andamento' ? 'bg-blue-500' : activity.status === 'atrasado' ? 'bg-red-500' : 'bg-slate-300'}`}
                            style={{
                              width: `${activity.progresso}%`,
                            }}
                          />
                        </div>
                      </div>
                    </td>

                    {/* Arrow */}
                    <td className="px-2 py-3">
                      <ChevronRightIcon
                        className={`w-4 h-4 transition-colors ${isSelected ? 'text-blue-500' : 'text-slate-300'}`}
                      />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Table footer summary */}
      <div className="flex items-center justify-between mt-2 px-1 text-xs text-slate-500">
        <span>9 atividades · 1 em andamento · 1 concluída · 7 pendentes</span>
        <span className="font-medium text-slate-600">
          Progresso geral: <span className="text-blue-600">18%</span>
        </span>
      </div>
    </div>
  )
}
export type { Activity }
