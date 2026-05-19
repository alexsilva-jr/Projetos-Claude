import { useState } from 'react'
import {
  PlayIcon,
  PauseIcon,
  CheckCircleIcon,
  ClipboardListIcon,
  ArrowRightLeftIcon,
  MoreHorizontalIcon,
  WrenchIcon,
  CheckSquareIcon,
  FlaskConicalIcon,
  PackageIcon,
  TruckIcon,
  UserIcon,
  ClockIcon,
  XIcon,
  ChevronDownIcon,
  AlertTriangleIcon,
  BanIcon,
  PlusIcon,
  HistoryIcon,
  ChevronUpIcon,
  CheckIcon,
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
const initialActivities: Activity[] = [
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
    status: 'pausado',
    prioridade: 'normal',
    prevInicio: '11:30',
    prevFim: '12:30',
    tempoPlaneado: 60,
    tempoReal: 22,
    progresso: 35,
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
    status: 'atrasado',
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
const rowBgConfig: Record<ActivityStatus, string> = {
  em_andamento: 'bg-blue-50 border-l-[3px] border-l-blue-500',
  concluido: 'bg-green-50 border-l-[3px] border-l-green-500',
  pendente: 'bg-white border-l-[3px] border-l-transparent',
  pausado: 'bg-slate-50 border-l-[3px] border-l-slate-400',
  atrasado: 'bg-red-50 border-l-[3px] border-l-red-500',
  aguardando: 'bg-purple-50 border-l-[3px] border-l-purple-400',
}
interface ApontamentoModalProps {
  activity: Activity
  onClose: () => void
}
type ApontamentoTab = 'materiaprima' | 'subprodutos' | 'recursos'
interface ApontamentoEntry {
  id: string
  data: string
  hora: string
  operador: string
  qtdProduzida: number
  qtdPerda: number
}
interface MateriaPrima {
  codigo: string
  descricao: string
  referencia: string
  complemento: string
  controle: string
  unidade: string
  tipoUso: string
  qtdPlanejada: number
  qtdApontada: string
  qtdPerda: string
}
interface Subproduto {
  codigo: string
  descricao: string
  referencia: string
  complemento: string
  controle: string
  unidade: string
  tipoUso: string
  qtdApontada: string
  qtdPerda: string
}
interface RecursoCT {
  codigo: string
  descricao: string
  referencia: string
  complemento: string
  controle: string
  unidade: string
  tipoUso: string
  qtdApontada: string
  qtdPerda: string
}
const mockHistorico: ApontamentoEntry[] = [
  {
    id: 'AP001',
    data: '03/03/2026',
    hora: '08:15',
    operador: 'Carlos Mendes',
    qtdProduzida: 50,
    qtdPerda: 1,
  },
  {
    id: 'AP002',
    data: '03/03/2026',
    hora: '09:42',
    operador: 'Carlos Mendes',
    qtdProduzida: 50,
    qtdPerda: 1,
  },
]
const mockMateriasPrimas: MateriaPrima[] = [
  {
    codigo: 'ACO-316L-001',
    descricao: 'Aço Inox 316L – Barra Redonda Ø60mm',
    referencia: 'MP-001',
    complemento: 'Fornecedor A',
    controle: 'Lote',
    unidade: 'KG',
    tipoUso: 'Consumo',
    qtdPlanejada: 12.5,
    qtdApontada: '',
    qtdPerda: '',
  },
  {
    codigo: 'ORING-DN50-002',
    descricao: 'O-Ring Vedação DN50 EPDM',
    referencia: 'MP-002',
    complemento: 'Kit vedação',
    controle: 'Série',
    unidade: 'PC',
    tipoUso: 'Consumo',
    qtdPlanejada: 4,
    qtdApontada: '',
    qtdPerda: '',
  },
  {
    codigo: 'PAR-M8-003',
    descricao: 'Parafuso M8x25 Inox A2',
    referencia: 'MP-003',
    complemento: 'DIN 933',
    controle: 'Lote',
    unidade: 'PC',
    tipoUso: 'Consumo',
    qtdPlanejada: 8,
    qtdApontada: '',
    qtdPerda: '',
  },
]
const mockSubprodutos: Subproduto[] = [
  {
    codigo: 'CAV-316L-001',
    descricao: 'Cavaco de Aço Inox 316L',
    referencia: 'SP-001',
    complemento: 'Reciclagem',
    controle: 'Lote',
    unidade: 'KG',
    tipoUso: 'Gerado',
    qtdApontada: '',
    qtdPerda: '',
  },
]
const mockRecursos: RecursoCT[] = [
  {
    codigo: 'CNC-03-OP',
    descricao: 'Operador CNC – Turno A',
    referencia: 'REC-001',
    complemento: 'Usinagem CNC',
    controle: 'N/A',
    unidade: 'H',
    tipoUso: 'Mão de Obra',
    qtdApontada: '',
    qtdPerda: '',
  },
  {
    codigo: 'CNC-03-MAQ',
    descricao: 'Máquina CNC Mazak QT-250',
    referencia: 'REC-002',
    complemento: 'Centro CNC-03',
    controle: 'N/A',
    unidade: 'H',
    tipoUso: 'Máquina',
    qtdApontada: '',
    qtdPerda: '',
  },
]
function ApontamentoModal({ activity, onClose }: ApontamentoModalProps) {
  const [activeTab, setActiveTab] = useState<ApontamentoTab>('materiaprima')
  const [showHistory, setShowHistory] = useState(true)
  const [qtdProduzida, setQtdProduzida] = useState('')
  const [qtdPerda, setQtdPerda] = useState('')
  const [materiasPrimas, setMateriasPrimas] =
    useState<MateriaPrima[]>(mockMateriasPrimas)
  const [subprodutos, setSubprodutos] = useState<Subproduto[]>(mockSubprodutos)
  const [recursos, setRecursos] = useState<RecursoCT[]>(mockRecursos)
  const [historico] = useState<ApontamentoEntry[]>(mockHistorico)
  const totalProduzido = historico.reduce((s, e) => s + e.qtdProduzida, 0)
  const totalPerda = historico.reduce((s, e) => s + e.qtdPerda, 0)
  const qtdPlanejada = 100
  const updateMP = (
    idx: number,
    field: 'qtdApontada' | 'qtdPerda',
    val: string,
  ) => {
    setMateriasPrimas((prev) =>
      prev.map((mp, i) =>
        i === idx
          ? {
              ...mp,
              [field]: val,
            }
          : mp,
      ),
    )
  }
  const updateSP = (
    idx: number,
    field: 'qtdApontada' | 'qtdPerda',
    val: string,
  ) => {
    setSubprodutos((prev) =>
      prev.map((sp, i) =>
        i === idx
          ? {
              ...sp,
              [field]: val,
            }
          : sp,
      ),
    )
  }
  const updateREC = (
    idx: number,
    field: 'qtdApontada' | 'qtdPerda',
    val: string,
  ) => {
    setRecursos((prev) =>
      prev.map((r, i) =>
        i === idx
          ? {
              ...r,
              [field]: val,
            }
          : r,
      ),
    )
  }
  const tabs: {
    id: ApontamentoTab
    label: string
    count: number
  }[] = [
    {
      id: 'materiaprima',
      label: 'Matéria-Prima',
      count: materiasPrimas.length,
    },
    {
      id: 'subprodutos',
      label: 'Subprodutos',
      count: subprodutos.length,
    },
    {
      id: 'recursos',
      label: 'Recursos CT',
      count: recursos.length,
    },
  ]
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden">
        {/* ── Modal Header ── */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 flex-shrink-0">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-blue-200 text-xs font-semibold uppercase tracking-widest">
                Apontamento de Produção
              </p>
              <h3 className="text-white font-bold text-base mt-0.5">
                {activity.descricao}
              </h3>
              <p className="text-blue-300 text-xs mt-1 font-mono">
                {activity.codigo} · {activity.maquina} · {activity.setor}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-blue-200 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/10 flex-shrink-0"
            >
              <XIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Progress summary chips */}
          <div className="flex items-center gap-2 mt-3 flex-wrap">
            <div className="flex items-center gap-1.5 bg-white/10 rounded-lg px-2.5 py-1">
              <span className="text-blue-200 text-xs">Planejado:</span>
              <span className="text-white text-xs font-bold">
                {qtdPlanejada} pç
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-green-500/20 rounded-lg px-2.5 py-1">
              <span className="text-green-200 text-xs">Produzido:</span>
              <span className="text-green-100 text-xs font-bold">
                {totalProduzido} pç
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-red-500/20 rounded-lg px-2.5 py-1">
              <span className="text-red-200 text-xs">Perda:</span>
              <span className="text-red-100 text-xs font-bold">
                {totalPerda} pç
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-amber-500/20 rounded-lg px-2.5 py-1">
              <span className="text-amber-200 text-xs">Saldo:</span>
              <span className="text-amber-100 text-xs font-bold">
                {qtdPlanejada - totalProduzido - totalPerda} pç
              </span>
            </div>
            <div className="ml-auto flex items-center gap-1.5 bg-white/10 rounded-lg px-2.5 py-1">
              <HistoryIcon className="w-3 h-3 text-blue-200" />
              <span className="text-blue-200 text-xs">
                {historico.length} apontamento(s)
              </span>
            </div>
          </div>
        </div>

        {/* ── Scrollable body ── */}
        <div className="flex-1 overflow-y-auto">
          {/* ── Histórico de Apontamentos ── */}
          <div className="border-b border-slate-100">
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="w-full flex items-center justify-between px-6 py-3 text-left hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-2">
                <HistoryIcon className="w-4 h-4 text-slate-400" />
                <span className="text-sm font-semibold text-slate-700">
                  Histórico de Apontamentos
                </span>
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-semibold">
                  {historico.length}
                </span>
              </div>
              {showHistory ? (
                <ChevronUpIcon className="w-4 h-4 text-slate-400" />
              ) : (
                <ChevronDownIcon className="w-4 h-4 text-slate-400" />
              )}
            </button>
            {showHistory && (
              <div className="px-6 pb-3">
                <div className="rounded-lg border border-slate-200 overflow-hidden">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200">
                        <th className="text-left px-3 py-2 font-semibold text-slate-500 uppercase tracking-wider">
                          Apontamento
                        </th>
                        <th className="text-left px-3 py-2 font-semibold text-slate-500 uppercase tracking-wider">
                          Data / Hora
                        </th>
                        <th className="text-left px-3 py-2 font-semibold text-slate-500 uppercase tracking-wider">
                          Operador
                        </th>
                        <th className="text-center px-3 py-2 font-semibold text-green-600 uppercase tracking-wider bg-green-50">
                          Qtd. Produzida
                        </th>
                        <th className="text-center px-3 py-2 font-semibold text-red-600 uppercase tracking-wider bg-red-50">
                          Qtd. Perda
                        </th>
                        <th className="text-center px-3 py-2 font-semibold text-slate-500 uppercase tracking-wider">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {historico.map((entry) => (
                        <tr key={entry.id} className="bg-white">
                          <td className="px-3 py-2 font-mono text-slate-500">
                            {entry.id}
                          </td>
                          <td className="px-3 py-2 text-slate-600">
                            {entry.data} {entry.hora}
                          </td>
                          <td className="px-3 py-2 text-slate-600">
                            {entry.operador}
                          </td>
                          <td className="px-3 py-2 text-center">
                            <span className="inline-flex items-center justify-center min-w-[48px] px-2 py-1 bg-green-50 border border-green-200 text-green-700 font-bold rounded-md">
                              {entry.qtdProduzida}
                            </span>
                          </td>
                          <td className="px-3 py-2 text-center">
                            <span className="inline-flex items-center justify-center min-w-[48px] px-2 py-1 bg-red-50 border border-red-200 text-red-700 font-bold rounded-md">
                              {entry.qtdPerda}
                            </span>
                          </td>
                          <td className="px-3 py-2 text-center">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                              <CheckIcon className="w-3 h-3" />
                              Registrado
                            </span>
                          </td>
                        </tr>
                      ))}
                      {/* Totals row */}
                      <tr className="bg-slate-50 border-t-2 border-slate-200">
                        <td
                          colSpan={3}
                          className="px-3 py-2 text-xs font-bold text-slate-600 uppercase tracking-wider"
                        >
                          Total Acumulado
                        </td>
                        <td className="px-3 py-2 text-center">
                          <span className="inline-flex items-center justify-center min-w-[48px] px-2 py-1 bg-green-100 border border-green-300 text-green-800 font-bold rounded-md">
                            {totalProduzido}
                          </span>
                        </td>
                        <td className="px-3 py-2 text-center">
                          <span className="inline-flex items-center justify-center min-w-[48px] px-2 py-1 bg-red-100 border border-red-300 text-red-800 font-bold rounded-md">
                            {totalPerda}
                          </span>
                        </td>
                        <td />
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* ── GRADE SUPERIOR: Novo Apontamento – Produto Acabado ── */}
          <div className="px-6 py-4 border-b border-slate-100">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1 h-4 bg-blue-500 rounded-full" />
              <h4 className="text-sm font-bold text-slate-700">
                Novo Apontamento — Produto Acabado
              </h4>
            </div>
            <div className="rounded-lg border border-slate-200 overflow-hidden">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-left px-3 py-2.5 font-semibold text-slate-500 uppercase tracking-wider w-32">
                      Código
                    </th>
                    <th className="text-left px-3 py-2.5 font-semibold text-slate-500 uppercase tracking-wider">
                      Descrição
                    </th>
                    <th className="text-left px-3 py-2.5 font-semibold text-slate-500 uppercase tracking-wider w-24 hidden lg:table-cell">
                      Referência
                    </th>
                    <th className="text-left px-3 py-2.5 font-semibold text-slate-500 uppercase tracking-wider w-28 hidden xl:table-cell">
                      Complemento
                    </th>
                    <th className="text-left px-3 py-2.5 font-semibold text-slate-500 uppercase tracking-wider w-20 hidden lg:table-cell">
                      Controle
                    </th>
                    <th className="text-left px-3 py-2.5 font-semibold text-slate-500 uppercase tracking-wider w-16">
                      Unid.
                    </th>
                    <th className="text-center px-3 py-2.5 font-bold text-green-700 uppercase tracking-wider w-36 bg-green-50 border-l border-green-200">
                      <div className="flex items-center justify-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        Qtd. Apontada
                      </div>
                    </th>
                    <th className="text-center px-3 py-2.5 font-bold text-red-700 uppercase tracking-wider w-32 bg-red-50 border-l border-red-200">
                      <div className="flex items-center justify-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                        Qtd. Perda
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white">
                    <td className="px-3 py-3 font-mono text-slate-600 font-medium">
                      {activity.codigoProduto}
                    </td>
                    <td className="px-3 py-3">
                      <p className="font-semibold text-slate-800">
                        {activity.produto}
                      </p>
                      <p className="text-slate-400 mt-0.5">Produto Acabado</p>
                    </td>
                    <td className="px-3 py-3 text-slate-500 hidden lg:table-cell font-mono">
                      REF-001
                    </td>
                    <td className="px-3 py-3 text-slate-500 hidden xl:table-cell">
                      Aço Inox 316L
                    </td>
                    <td className="px-3 py-3 hidden lg:table-cell">
                      <span className="px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded text-xs font-medium">
                        Série
                      </span>
                    </td>
                    <td className="px-3 py-3 text-slate-600 font-medium">UN</td>
                    {/* Qtd. Apontada — highlighted */}
                    <td className="px-3 py-3 bg-green-50 border-l border-green-100">
                      <input
                        type="number"
                        value={qtdProduzida}
                        onChange={(e) => setQtdProduzida(e.target.value)}
                        placeholder="0"
                        className="w-full px-2.5 py-2 text-sm font-bold text-green-800 bg-white border-2 border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400/30 focus:border-green-500 text-center placeholder-green-300"
                        min="0"
                      />
                    </td>
                    {/* Qtd. Perda — highlighted */}
                    <td className="px-3 py-3 bg-red-50 border-l border-red-100">
                      <input
                        type="number"
                        value={qtdPerda}
                        onChange={(e) => setQtdPerda(e.target.value)}
                        placeholder="0"
                        className="w-full px-2.5 py-2 text-sm font-bold text-red-800 bg-white border-2 border-red-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400/30 focus:border-red-500 text-center placeholder-red-300"
                        min="0"
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* ── GRADE INFERIOR: Matéria-Prima / Subprodutos / Recursos ── */}
          <div className="px-6 py-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-1 h-4 bg-emerald-500 rounded-full" />
                <h4 className="text-sm font-bold text-slate-700">
                  Consumo / Geração
                </h4>
              </div>
              {/* Tabs */}
              <div className="flex items-center bg-slate-100 rounded-lg p-0.5 gap-0.5">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${activeTab === tab.id ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    {tab.label}
                    <span
                      className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${activeTab === tab.id ? 'bg-blue-100 text-blue-700' : 'bg-slate-200 text-slate-500'}`}
                    >
                      {tab.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 overflow-hidden">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-left px-3 py-2.5 font-semibold text-slate-500 uppercase tracking-wider w-32">
                      Código
                    </th>
                    <th className="text-left px-3 py-2.5 font-semibold text-slate-500 uppercase tracking-wider">
                      Descrição
                    </th>
                    <th className="text-left px-3 py-2.5 font-semibold text-slate-500 uppercase tracking-wider w-24 hidden lg:table-cell">
                      Referência
                    </th>
                    <th className="text-left px-3 py-2.5 font-semibold text-slate-500 uppercase tracking-wider w-28 hidden xl:table-cell">
                      Complemento
                    </th>
                    <th className="text-left px-3 py-2.5 font-semibold text-slate-500 uppercase tracking-wider w-20 hidden lg:table-cell">
                      Controle
                    </th>
                    <th className="text-left px-3 py-2.5 font-semibold text-slate-500 uppercase tracking-wider w-16">
                      Unid.
                    </th>
                    <th className="text-left px-3 py-2.5 font-semibold text-slate-500 uppercase tracking-wider w-24 hidden md:table-cell">
                      Tipo Uso
                    </th>
                    <th className="text-center px-3 py-2.5 font-bold text-green-700 uppercase tracking-wider w-36 bg-green-50 border-l border-green-200">
                      <div className="flex items-center justify-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        Qtd. Apontada
                      </div>
                    </th>
                    <th className="text-center px-3 py-2.5 font-bold text-red-700 uppercase tracking-wider w-32 bg-red-50 border-l border-red-200">
                      <div className="flex items-center justify-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                        Qtd. Perda
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {activeTab === 'materiaprima' &&
                    materiasPrimas.map((mp, idx) => (
                      <tr key={mp.codigo} className="bg-white">
                        <td className="px-3 py-3 font-mono text-slate-600 font-medium">
                          {mp.codigo}
                        </td>
                        <td className="px-3 py-3">
                          <p className="font-semibold text-slate-800 leading-tight">
                            {mp.descricao}
                          </p>
                          <p className="text-slate-400 mt-0.5">
                            Plan.: {mp.qtdPlanejada} {mp.unidade}
                          </p>
                        </td>
                        <td className="px-3 py-3 text-slate-500 hidden lg:table-cell font-mono">
                          {mp.referencia}
                        </td>
                        <td className="px-3 py-3 text-slate-500 hidden xl:table-cell">
                          {mp.complemento}
                        </td>
                        <td className="px-3 py-3 hidden lg:table-cell">
                          <span className="px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded text-xs font-medium">
                            {mp.controle}
                          </span>
                        </td>
                        <td className="px-3 py-3 text-slate-600 font-medium">
                          {mp.unidade}
                        </td>
                        <td className="px-3 py-3 hidden md:table-cell">
                          <span className="px-1.5 py-0.5 bg-blue-50 text-blue-700 border border-blue-100 rounded text-xs font-medium">
                            {mp.tipoUso}
                          </span>
                        </td>
                        <td className="px-3 py-3 bg-green-50 border-l border-green-100">
                          <input
                            type="number"
                            value={mp.qtdApontada}
                            onChange={(e) =>
                              updateMP(idx, 'qtdApontada', e.target.value)
                            }
                            placeholder={String(mp.qtdPlanejada)}
                            className="w-full px-2 py-1.5 text-sm font-bold text-green-800 bg-white border-2 border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400/30 focus:border-green-500 text-center placeholder-green-300"
                            min="0"
                          />
                        </td>
                        <td className="px-3 py-3 bg-red-50 border-l border-red-100">
                          <input
                            type="number"
                            value={mp.qtdPerda}
                            onChange={(e) =>
                              updateMP(idx, 'qtdPerda', e.target.value)
                            }
                            placeholder="0"
                            className="w-full px-2 py-1.5 text-sm font-bold text-red-800 bg-white border-2 border-red-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400/30 focus:border-red-500 text-center placeholder-red-300"
                            min="0"
                          />
                        </td>
                      </tr>
                    ))}

                  {activeTab === 'subprodutos' &&
                    subprodutos.map((sp, idx) => (
                      <tr key={sp.codigo} className="bg-white">
                        <td className="px-3 py-3 font-mono text-slate-600 font-medium">
                          {sp.codigo}
                        </td>
                        <td className="px-3 py-3">
                          <p className="font-semibold text-slate-800 leading-tight">
                            {sp.descricao}
                          </p>
                          <p className="text-slate-400 mt-0.5">Subproduto</p>
                        </td>
                        <td className="px-3 py-3 text-slate-500 hidden lg:table-cell font-mono">
                          {sp.referencia}
                        </td>
                        <td className="px-3 py-3 text-slate-500 hidden xl:table-cell">
                          {sp.complemento}
                        </td>
                        <td className="px-3 py-3 hidden lg:table-cell">
                          <span className="px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded text-xs font-medium">
                            {sp.controle}
                          </span>
                        </td>
                        <td className="px-3 py-3 text-slate-600 font-medium">
                          {sp.unidade}
                        </td>
                        <td className="px-3 py-3 hidden md:table-cell">
                          <span className="px-1.5 py-0.5 bg-purple-50 text-purple-700 border border-purple-100 rounded text-xs font-medium">
                            {sp.tipoUso}
                          </span>
                        </td>
                        <td className="px-3 py-3 bg-green-50 border-l border-green-100">
                          <input
                            type="number"
                            value={sp.qtdApontada}
                            onChange={(e) =>
                              updateSP(idx, 'qtdApontada', e.target.value)
                            }
                            placeholder="0"
                            className="w-full px-2 py-1.5 text-sm font-bold text-green-800 bg-white border-2 border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400/30 focus:border-green-500 text-center placeholder-green-300"
                            min="0"
                          />
                        </td>
                        <td className="px-3 py-3 bg-red-50 border-l border-red-100">
                          <input
                            type="number"
                            value={sp.qtdPerda}
                            onChange={(e) =>
                              updateSP(idx, 'qtdPerda', e.target.value)
                            }
                            placeholder="0"
                            className="w-full px-2 py-1.5 text-sm font-bold text-red-800 bg-white border-2 border-red-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400/30 focus:border-red-500 text-center placeholder-red-300"
                            min="0"
                          />
                        </td>
                      </tr>
                    ))}

                  {activeTab === 'recursos' &&
                    recursos.map((rec, idx) => (
                      <tr key={rec.codigo} className="bg-white">
                        <td className="px-3 py-3 font-mono text-slate-600 font-medium">
                          {rec.codigo}
                        </td>
                        <td className="px-3 py-3">
                          <p className="font-semibold text-slate-800 leading-tight">
                            {rec.descricao}
                          </p>
                          <p className="text-slate-400 mt-0.5">
                            Centro de Trabalho
                          </p>
                        </td>
                        <td className="px-3 py-3 text-slate-500 hidden lg:table-cell font-mono">
                          {rec.referencia}
                        </td>
                        <td className="px-3 py-3 text-slate-500 hidden xl:table-cell">
                          {rec.complemento}
                        </td>
                        <td className="px-3 py-3 hidden lg:table-cell">
                          <span className="px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded text-xs font-medium">
                            {rec.controle}
                          </span>
                        </td>
                        <td className="px-3 py-3 text-slate-600 font-medium">
                          {rec.unidade}
                        </td>
                        <td className="px-3 py-3 hidden md:table-cell">
                          <span className="px-1.5 py-0.5 bg-amber-50 text-amber-700 border border-amber-100 rounded text-xs font-medium">
                            {rec.tipoUso}
                          </span>
                        </td>
                        <td className="px-3 py-3 bg-green-50 border-l border-green-100">
                          <input
                            type="number"
                            value={rec.qtdApontada}
                            onChange={(e) =>
                              updateREC(idx, 'qtdApontada', e.target.value)
                            }
                            placeholder="0"
                            className="w-full px-2 py-1.5 text-sm font-bold text-green-800 bg-white border-2 border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400/30 focus:border-green-500 text-center placeholder-green-300"
                            min="0"
                          />
                        </td>
                        <td className="px-3 py-3 bg-red-50 border-l border-red-100">
                          <input
                            type="number"
                            value={rec.qtdPerda}
                            onChange={(e) =>
                              updateREC(idx, 'qtdPerda', e.target.value)
                            }
                            placeholder="0"
                            className="w-full px-2 py-1.5 text-sm font-bold text-red-800 bg-white border-2 border-red-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400/30 focus:border-red-500 text-center placeholder-red-300"
                            min="0"
                          />
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ── Modal Footer ── */}
        <div className="flex-shrink-0 border-t border-slate-200 bg-slate-50 px-6 py-4 flex items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            Apontamento será registrado para{' '}
            <span className="font-semibold text-slate-700">
              {activity.codigo}
            </span>{' '}
            · Operador:{' '}
            <span className="font-semibold text-slate-700">Carlos Mendes</span>
          </p>
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-600 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={onClose}
              className="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-colors shadow-sm shadow-blue-200"
            >
              <PlusIcon className="w-4 h-4" />
              Registrar Apontamento
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
interface MovimentacaoModalProps {
  activity: Activity
  onClose: () => void
}
function MovimentacaoModal({ activity, onClose }: MovimentacaoModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
        <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 px-5 py-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-emerald-200 text-xs font-medium uppercase tracking-wider">
                Movimentação de Material
              </p>
              <h3 className="text-white font-semibold text-sm mt-0.5">
                {activity.descricao}
              </h3>
              <p className="text-emerald-300 text-xs mt-0.5 font-mono">
                {activity.codigo}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-emerald-200 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
            >
              <XIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              Tipo de Movimentação
            </label>
            <div className="relative">
              <select className="w-full appearance-none pl-3 pr-8 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 text-slate-700 bg-white">
                <option>Entrada de Material</option>
                <option>Saída de Material</option>
                <option>Transferência entre Setores</option>
                <option>Consumo de Matéria-Prima</option>
                <option>Devolução ao Almoxarifado</option>
              </select>
              <ChevronDownIcon className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">
                Código do Material
              </label>
              <input
                type="text"
                defaultValue="ACO-316L-001"
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 text-slate-700"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">
                Quantidade (kg)
              </label>
              <input
                type="number"
                defaultValue="12.5"
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 text-slate-700 font-semibold"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              Destino / Origem
            </label>
            <input
              type="text"
              placeholder="Ex: Almoxarifado Central"
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 text-slate-700 placeholder-slate-400"
            />
          </div>
          <div className="flex gap-2 pt-1">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={onClose}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg transition-colors"
            >
              <ArrowRightLeftIcon className="w-4 h-4" />
              Confirmar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
type ModalType = 'apontamento' | 'movimentacao' | null
export function ActivityTable() {
  const [activities, setActivities] = useState<Activity[]>(initialActivities)
  const [openMenuId, setOpenMenuId] = useState<string | null>(null)
  const [modal, setModal] = useState<{
    type: ModalType
    activity: Activity | null
  }>({
    type: null,
    activity: null,
  })
  const updateStatus = (id: string, newStatus: ActivityStatus) => {
    setActivities((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              status: newStatus,
              progresso:
                newStatus === 'concluido'
                  ? 100
                  : newStatus === 'em_andamento' && a.progresso === 0
                    ? 5
                    : a.progresso,
            }
          : a,
      ),
    )
    setOpenMenuId(null)
  }
  const openModal = (type: ModalType, activity: Activity) => {
    setModal({
      type,
      activity,
    })
    setOpenMenuId(null)
  }
  const closeModal = () =>
    setModal({
      type: null,
      activity: null,
    })
  return (
    <>
      {/* Modals */}
      {modal.type === 'apontamento' && modal.activity && (
        <ApontamentoModal activity={modal.activity} onClose={closeModal} />
      )}
      {modal.type === 'movimentacao' && modal.activity && (
        <MovimentacaoModal activity={modal.activity} onClose={closeModal} />
      )}

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Table header */}
        <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
            <ClipboardListIcon className="w-4 h-4 text-slate-400" />
            Lista de Atividades
          </h2>
          <span className="text-xs text-slate-400 bg-slate-50 border border-slate-200 px-2 py-1 rounded-md">
            {activities.length} atividades
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-slate-500 uppercase tracking-wider w-10">
                  Seq
                </th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-slate-500 uppercase tracking-wider min-w-[260px]">
                  Atividade / Produto
                </th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-slate-500 uppercase tracking-wider w-36 hidden lg:table-cell">
                  Setor / Executante
                </th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-slate-500 uppercase tracking-wider w-24 hidden xl:table-cell">
                  Horário
                </th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-slate-500 uppercase tracking-wider w-28">
                  Status
                </th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-slate-500 uppercase tracking-wider w-16 hidden md:table-cell">
                  Prior.
                </th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-slate-500 uppercase tracking-wider w-28 hidden md:table-cell">
                  Progresso
                </th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-slate-500 uppercase tracking-wider min-w-[280px]">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {activities.map((activity) => {
                const IconComp = activity.icon
                const priority = priorityConfig[activity.prioridade]
                const rowBg = rowBgConfig[activity.status]
                const isMenuOpen = openMenuId === activity.id
                const canStart =
                  activity.status === 'pendente' ||
                  activity.status === 'aguardando' ||
                  activity.status === 'pausado'
                const canPause = activity.status === 'em_andamento'
                const canFinish = activity.status === 'em_andamento'
                const canSuspend =
                  activity.status === 'em_andamento' ||
                  activity.status === 'pausado'
                return (
                  <tr
                    key={activity.id}
                    className={`transition-colors ${rowBg}`}
                  >
                    {/* Seq */}
                    <td className="px-3 py-3">
                      <span className="text-xs font-mono text-slate-400 font-medium">
                        {String(activity.seq).padStart(2, '0')}
                      </span>
                    </td>

                    {/* Atividade / Produto */}
                    <td className="px-3 py-3">
                      <div className="flex items-start gap-2.5">
                        <div
                          className={`w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5 ${activity.status === 'em_andamento' ? 'bg-blue-100' : activity.status === 'concluido' ? 'bg-green-100' : activity.status === 'atrasado' ? 'bg-red-100' : activity.status === 'pausado' ? 'bg-slate-200' : activity.status === 'aguardando' ? 'bg-purple-100' : 'bg-slate-100'}`}
                        >
                          <IconComp
                            className={`w-3.5 h-3.5 ${activity.status === 'em_andamento' ? 'text-blue-600' : activity.status === 'concluido' ? 'text-green-600' : activity.status === 'atrasado' ? 'text-red-600' : activity.status === 'pausado' ? 'text-slate-500' : activity.status === 'aguardando' ? 'text-purple-600' : 'text-slate-500'}`}
                          />
                        </div>
                        <div>
                          <p className="font-medium text-slate-800 leading-tight">
                            {activity.descricao}
                          </p>
                          <p className="text-xs text-slate-400 mt-0.5 font-mono">
                            {activity.codigo}
                          </p>
                          <div className="flex items-center gap-1 mt-0.5">
                            <PackageIcon className="w-3 h-3 text-slate-300 flex-shrink-0" />
                            <span className="text-xs text-slate-500">
                              {activity.produto}
                            </span>
                            <span className="text-xs text-slate-300 font-mono">
                              · {activity.codigoProduto}
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Setor / Executante */}
                    <td className="px-3 py-3 hidden lg:table-cell">
                      <div className="flex items-start gap-1.5">
                        <UserIcon className="w-3 h-3 text-slate-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs text-slate-600 font-medium leading-tight">
                            {activity.setor}
                          </p>
                          <p className="text-xs text-slate-400">
                            {activity.responsavel.split(' ')[0]}
                          </p>
                          <p className="text-xs text-slate-400 font-mono">
                            {activity.maquina}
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
                      <p className="text-xs text-slate-400 mt-0.5 pl-4">
                        {activity.tempoPlaneado}min plan.
                      </p>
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
                    <td className="px-3 py-3 hidden md:table-cell">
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
                            className={`h-full rounded-full transition-all duration-500 ${activity.status === 'concluido' ? 'bg-green-500' : activity.status === 'em_andamento' ? 'bg-blue-500' : activity.status === 'atrasado' ? 'bg-red-500' : activity.status === 'pausado' ? 'bg-slate-400' : 'bg-slate-200'}`}
                            style={{
                              width: `${activity.progresso}%`,
                            }}
                          />
                        </div>
                      </div>
                    </td>

                    {/* Ações */}
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {/* Iniciar */}
                        {canStart && (
                          <button
                            onClick={() =>
                              updateStatus(activity.id, 'em_andamento')
                            }
                            className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors shadow-sm shadow-blue-200"
                            title="Iniciar atividade"
                          >
                            <PlayIcon className="w-3 h-3" />
                            Iniciar
                          </button>
                        )}

                        {/* Pausar */}
                        {canPause && (
                          <button
                            onClick={() => updateStatus(activity.id, 'pausado')}
                            className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-amber-700 bg-amber-100 hover:bg-amber-200 border border-amber-200 rounded-lg transition-colors"
                            title="Pausar atividade"
                          >
                            <PauseIcon className="w-3 h-3" />
                            Pausar
                          </button>
                        )}

                        {/* Finalizar */}
                        {canFinish && (
                          <button
                            onClick={() =>
                              updateStatus(activity.id, 'concluido')
                            }
                            className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-green-700 bg-green-100 hover:bg-green-200 border border-green-200 rounded-lg transition-colors"
                            title="Finalizar atividade"
                          >
                            <CheckCircleIcon className="w-3 h-3" />
                            Finalizar
                          </button>
                        )}

                        {/* Apontar */}
                        <button
                          onClick={() => openModal('apontamento', activity)}
                          className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-600 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors"
                          title="Apontamento de produção"
                        >
                          <ClipboardListIcon className="w-3 h-3" />
                          Apontar
                        </button>

                        {/* Movimentar Material */}
                        <button
                          onClick={() => openModal('movimentacao', activity)}
                          className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors"
                          title="Movimentar material"
                        >
                          <ArrowRightLeftIcon className="w-3 h-3" />
                          Material
                        </button>

                        {/* More actions dropdown */}
                        <div className="relative">
                          <button
                            onClick={() =>
                              setOpenMenuId(isMenuOpen ? null : activity.id)
                            }
                            className="flex items-center justify-center w-7 h-7 text-slate-400 hover:text-slate-600 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors"
                            title="Mais ações"
                          >
                            <MoreHorizontalIcon className="w-3.5 h-3.5" />
                          </button>

                          {isMenuOpen && (
                            <div className="absolute right-0 top-full mt-1 w-44 bg-white border border-slate-200 rounded-xl shadow-lg z-30 py-1 overflow-hidden">
                              {canSuspend && (
                                <button
                                  onClick={() =>
                                    updateStatus(activity.id, 'pausado')
                                  }
                                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 transition-colors"
                                >
                                  <BanIcon className="w-3.5 h-3.5 text-slate-400" />
                                  Suspender
                                </button>
                              )}
                              <button
                                onClick={() => {
                                  setOpenMenuId(null)
                                }}
                                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 transition-colors"
                              >
                                <AlertTriangleIcon className="w-3.5 h-3.5 text-amber-400" />
                                Registrar Ocorrência
                              </button>
                              <button
                                onClick={() => {
                                  setOpenMenuId(null)
                                }}
                                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 transition-colors"
                              >
                                <WrenchIcon className="w-3.5 h-3.5 text-slate-400" />
                                Liberar Centro de Trabalho
                              </button>
                              <div className="border-t border-slate-100 my-1" />
                              <button
                                onClick={() => {
                                  setOpenMenuId(null)
                                }}
                                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-red-600 hover:bg-red-50 transition-colors"
                              >
                                <XIcon className="w-3.5 h-3.5" />
                                Cancelar Atividade
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Table footer */}
        <div className="px-4 py-2.5 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            {activities.filter((a) => a.status === 'em_andamento').length} em
            andamento ·{' '}
            {activities.filter((a) => a.status === 'concluido').length}{' '}
            concluída ·{' '}
            {activities.filter((a) => a.status === 'pendente').length} pendentes
            · {activities.filter((a) => a.status === 'pausado').length} pausadas
            · {activities.filter((a) => a.status === 'atrasado').length}{' '}
            atrasadas
          </span>
          <span className="text-xs font-medium text-slate-600">
            Progresso geral:{' '}
            <span className="text-blue-600">
              {Math.round(
                activities.reduce((sum, a) => sum + a.progresso, 0) /
                  activities.length,
              )}
              %
            </span>
          </span>
        </div>
      </div>
    </>
  )
}
