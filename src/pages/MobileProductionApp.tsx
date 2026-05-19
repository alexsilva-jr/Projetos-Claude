import { useState } from 'react'
import {
  MenuIcon,
  SearchIcon,
  BellIcon,
  UserCircleIcon,
  PlusIcon,
  CheckIcon,
  XIcon,
  MapPinIcon,
  TagIcon,
  ChevronDownIcon,
  Trash2Icon,
  ArrowLeftIcon,
} from 'lucide-react'
// --- Mock Data ---
type ActivityStatus = 'Disponível' | 'Em Execução' | 'Concluído'
interface Activity {
  id: string
  op: string
  name: string
  productCode: string
  productName: string
  route: string
  produced: number
  target: number
  losses: number
  status: ActivityStatus
  location: string
  control: string
}
const mockActivities: Activity[] = [
  {
    id: '1',
    op: 'OP 0326',
    name: 'Preparação da massa',
    productCode: '108',
    productName: 'Bolo de Chocolate',
    route: '999 - Produção bolo · Etapa 2/4',
    produced: 0,
    target: 100,
    losses: 0,
    status: 'Disponível',
    location: 'Mesa 1',
    control: 'Redondo',
  },
  {
    id: '2',
    op: 'OP 0327',
    name: 'Cobertura e decoração',
    productCode: '109',
    productName: 'Torta de Morango',
    route: '999 - Produção torta · Etapa 3/3',
    produced: 45,
    target: 80,
    losses: 2,
    status: 'Em Execução',
    location: 'Mesa 2',
    control: 'Quadrado',
  },
  {
    id: '3',
    op: 'OP 0328',
    name: 'Fermentação',
    productCode: '110',
    productName: 'Pão Integral',
    route: '998 - Produção pão · Etapa 1/3',
    produced: 100,
    target: 100,
    losses: 0,
    status: 'Concluído',
    location: 'Forno 1',
    control: 'Retangular',
  },
]
interface RawMaterial {
  id: string
  code: string
  name: string
  plannedQty: number
  unit: string
  consumo: string
  perda: string
  motivoPerda: string
  controle: string
  local: string
}
const mockRawMaterials: RawMaterial[] = [
  {
    id: '1',
    code: 'MP001',
    name: 'Farinha de trigo',
    plannedQty: 24,
    unit: 'kg',
    consumo: '24',
    perda: '0',
    motivoPerda: '0/0',
    controle: 'Lote 09012',
    local: 'Galpão 1',
  },
  {
    id: '2',
    code: 'MP002',
    name: 'Açúcar',
    plannedQty: 30,
    unit: 'kg',
    consumo: '30',
    perda: '0',
    motivoPerda: '0/0',
    controle: 'Refinado',
    local: 'Galpão 2',
  },
  {
    id: '3',
    code: 'MP003',
    name: 'Chocolate',
    plannedQty: 10,
    unit: 'kg',
    consumo: '10',
    perda: '0',
    motivoPerda: '0/0',
    controle: 'Em pó',
    local: 'Galpão 1',
  },
  {
    id: '4',
    code: 'MP004',
    name: 'Ovos',
    plannedQty: 300,
    unit: 'un',
    consumo: '300',
    perda: '0',
    motivoPerda: '0/0',
    controle: 'Lote 1293',
    local: 'Galpão 2',
  },
  {
    id: '5',
    code: 'MP005',
    name: 'Leite',
    plannedQty: 24,
    unit: 'L',
    consumo: '24',
    perda: '0',
    motivoPerda: '0/0',
    controle: 'Integral',
    local: 'Galpão 2',
  },
]
// --- Components ---
export function MobileProductionApp() {
  const [currentScreen, setCurrentScreen] = useState<'list' | 'appointment'>(
    'list',
  )
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(
    null,
  )
  const [activities, setActivities] = useState<Activity[]>(mockActivities)
  const handleAccept = (id: string) => {
    setActivities((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              status: 'Em Execução',
            }
          : a,
      ),
    )
  }
  const handleApontar = (activity: Activity) => {
    setSelectedActivity(activity)
    setCurrentScreen('appointment')
  }
  const handleBack = () => {
    setCurrentScreen('list')
    setSelectedActivity(null)
  }
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex justify-center">
      <div className="w-full max-w-md bg-slate-50 min-h-screen shadow-2xl relative flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-3">
              {currentScreen === 'appointment' ? (
                <button
                  onClick={handleBack}
                  className="p-1 -ml-1 text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  <ArrowLeftIcon className="w-6 h-6" />
                </button>
              ) : (
                <button className="p-1 -ml-1 text-slate-600 hover:bg-slate-100 rounded-lg">
                  <MenuIcon className="w-6 h-6" />
                </button>
              )}
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-teal-600 rounded-md flex items-center justify-center">
                  <span className="text-white text-xs font-bold">S</span>
                </div>
                <span className="font-semibold text-slate-800">
                  Operações de produção
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <SearchIcon className="w-5 h-5 text-slate-500" />
              <div className="relative">
                <BellIcon className="w-5 h-5 text-slate-500" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </div>
              <UserCircleIcon className="w-6 h-6 text-slate-600" />
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto pb-8">
          {currentScreen === 'list' ? (
            <ActivityListScreen
              activities={activities}
              onAccept={handleAccept}
              onApontar={handleApontar}
            />
          ) : (
            <AppointmentScreen
              activity={selectedActivity!}
              onCancel={handleBack}
              onConfirm={handleBack}
            />
          )}
        </div>
      </div>
    </div>
  )
}
// --- Screen 1: Activity List ---
function ActivityListScreen({
  activities,
  onAccept,
  onApontar,
}: {
  activities: Activity[]
  onAccept: (id: string) => void
  onApontar: (a: Activity) => void
}) {
  return (
    <div className="p-4 space-y-6">
      {/* Search & Filters */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar por OP"
            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-3 bg-white border border-teal-600 text-teal-700 font-medium rounded-xl hover:bg-teal-50 transition-colors">
          <PlusIcon className="w-5 h-5" />
          Filtros
        </button>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-slate-600 mb-3 px-1">
          Última OP utilizada:
        </h2>

        <div className="space-y-4">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm"
            >
              {/* Header Row */}
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-bold text-slate-800 text-lg leading-tight pr-2">
                  {activity.op} · {activity.name}
                </h3>
                <span
                  className={`px-2.5 py-1 text-xs font-medium rounded-full whitespace-nowrap ${activity.status === 'Disponível' ? 'bg-slate-100 text-slate-600' : activity.status === 'Em Execução' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}
                >
                  {activity.status}
                </span>
              </div>

              {/* Product Info */}
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="text-sm text-slate-700">
                  {activity.productCode} · {activity.productName}
                </span>
                <span className="text-xs bg-slate-100 text-slate-500 px-2 py-1 rounded-md">
                  {activity.route}
                </span>
              </div>

              {/* Progress */}
              <div className="mb-5">
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden mb-2">
                  <div
                    className="h-full bg-teal-600 rounded-full"
                    style={{
                      width: `${(activity.produced / activity.target) * 100}%`,
                    }}
                  />
                </div>
                <p className="text-sm text-slate-600">
                  <span className="font-bold text-slate-800">
                    {activity.produced}/{activity.target}
                  </span>{' '}
                  produzidos · Perdas {activity.losses}
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mb-4">
                {activity.status === 'Disponível' ? (
                  <>
                    <button
                      onClick={() => onAccept(activity.id)}
                      className="flex-1 flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white py-3.5 rounded-full font-medium transition-colors"
                    >
                      <CheckIcon className="w-5 h-5" />
                      Aceitar
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 bg-white border border-red-200 text-red-600 hover:bg-red-50 py-3.5 rounded-full font-medium transition-colors">
                      <XIcon className="w-5 h-5" />
                      Rejeitar
                    </button>
                  </>
                ) : activity.status === 'Em Execução' ? (
                  <button
                    onClick={() => onApontar(activity)}
                    className="w-full flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white py-3.5 rounded-full font-medium transition-colors"
                  >
                    Apontar
                  </button>
                ) : (
                  <button className="w-full flex items-center justify-center gap-2 bg-slate-100 text-slate-400 py-3.5 rounded-full font-medium cursor-not-allowed">
                    Concluído
                  </button>
                )}
              </div>

              {/* Footer Info */}
              <div className="flex items-center gap-4 text-xs text-slate-500 pt-3 border-t border-slate-100">
                <div className="flex items-center gap-1.5">
                  <MapPinIcon className="w-4 h-4" />
                  {activity.location}
                </div>
                <div className="flex items-center gap-1.5">
                  <TagIcon className="w-4 h-4" />
                  Controle: {activity.control}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
// --- Screen 2: Appointment Form ---
function AppointmentScreen({
  activity,
  onCancel,
  onConfirm,
}: {
  activity: Activity
  onCancel: () => void
  onConfirm: () => void
}) {
  const [qtdProduzida, setQtdProduzida] = useState('100')
  const [perdaTotal, setPerdaTotal] = useState('0')
  const [materials, setMaterials] = useState<RawMaterial[]>(mockRawMaterials)
  const updateMaterial = (
    id: string,
    field: keyof RawMaterial,
    value: string,
  ) => {
    setMaterials((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              [field]: value,
            }
          : m,
      ),
    )
  }
  const removeMaterial = (id: string) => {
    setMaterials((prev) => prev.filter((m) => m.id !== id))
  }
  return (
    <div className="flex flex-col min-h-full bg-slate-50">
      {/* Sticky Header Actions */}
      <div className="bg-white border-b border-slate-200 p-4 sticky top-0 z-30 shadow-sm">
        <h1 className="font-bold text-slate-800 text-lg leading-tight mb-1">
          Apontar {activity.op} · {activity.name}
        </h1>
        <p className="text-sm text-slate-600 mb-3">
          {activity.productCode} · {activity.productName}
        </p>

        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-slate-300 rounded-full"
              style={{
                width: '0%',
              }}
            />
          </div>
          <span className="text-sm font-medium text-slate-700 whitespace-nowrap">
            0/100 produzidos
          </span>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-3.5 bg-white border border-slate-200 text-teal-700 font-medium rounded-full hover:bg-slate-50 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            className="flex-[2] py-3.5 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-full transition-colors"
          >
            Confirmar apontamento
          </button>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Produção Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h2 className="font-bold text-slate-800 mb-5 text-lg">Produção</h2>

          <div className="space-y-5">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                <CheckIcon className="w-4 h-4 text-teal-600" />
                Quantidade produzida
              </label>
              <input
                type="number"
                value={qtdProduzida}
                onChange={(e) => setQtdProduzida(e.target.value)}
                className="w-full px-4 py-4 text-2xl font-bold text-slate-800 bg-white border-2 border-slate-200 rounded-xl focus:outline-none focus:border-teal-500 transition-colors"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                <XIcon className="w-4 h-4 text-red-500" />
                Perda total
              </label>
              <input
                type="number"
                value={perdaTotal}
                onChange={(e) => setPerdaTotal(e.target.value)}
                className="w-full px-4 py-4 text-2xl font-bold text-slate-800 bg-white border-2 border-slate-200 rounded-xl focus:outline-none focus:border-red-400 transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Matéria-prima Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-slate-800 text-lg">
              Matéria-prima consumida
            </h2>
          </div>

          <button className="w-full flex items-center justify-center gap-2 py-3.5 mb-6 bg-teal-50 text-teal-700 font-medium rounded-xl border border-teal-100 hover:bg-teal-100 transition-colors">
            <PlusIcon className="w-5 h-5" />
            Adicionar matéria-prima
          </button>

          <div className="space-y-6">
            {materials.map((mp, index) => (
              <div
                key={mp.id}
                className={`pb-6 ${index !== materials.length - 1 ? 'border-b border-slate-100' : ''}`}
              >
                {/* MP Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-slate-800">
                      {mp.code} · {mp.name}
                    </h3>
                    <span className="inline-block mt-1 px-2 py-0.5 bg-slate-100 text-slate-600 text-xs font-medium rounded-md">
                      Previsto: {mp.plannedQty} {mp.unit}
                    </span>
                  </div>
                  <button
                    onClick={() => removeMaterial(mp.id)}
                    className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2Icon className="w-5 h-5" />
                  </button>
                </div>

                {/* MP Inputs Grid */}
                <div className="grid grid-cols-2 gap-3">
                  {/* Consumo */}
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1.5">
                      Consumo
                    </label>
                    <input
                      type="number"
                      value={mp.consumo}
                      onChange={(e) =>
                        updateMaterial(mp.id, 'consumo', e.target.value)
                      }
                      className="w-full px-3 py-3 text-base font-semibold text-teal-700 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-teal-500"
                    />
                  </div>

                  {/* Perda */}
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1.5">
                      Perda
                    </label>
                    <input
                      type="number"
                      value={mp.perda}
                      onChange={(e) =>
                        updateMaterial(mp.id, 'perda', e.target.value)
                      }
                      className="w-full px-3 py-3 text-base font-semibold text-red-600 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-red-400"
                    />
                  </div>

                  {/* Motivo Perda */}
                  <div className="col-span-2">
                    <label className="block text-xs font-medium text-slate-500 mb-1.5">
                      Motivo perda
                    </label>
                    <div className="relative">
                      <select
                        value={mp.motivoPerda}
                        onChange={(e) =>
                          updateMaterial(mp.id, 'motivoPerda', e.target.value)
                        }
                        className="w-full appearance-none px-3 py-3 text-sm text-slate-700 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-teal-500"
                      >
                        <option value="0/0">0/0 - Sem motivo</option>
                        <option value="1">1 - Quebra</option>
                        <option value="2">2 - Vencimento</option>
                      </select>
                      <ChevronDownIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    </div>
                  </div>

                  {/* Unidade */}
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1.5">
                      Unidade
                    </label>
                    <div className="relative">
                      <select
                        value={mp.unit}
                        onChange={(e) =>
                          updateMaterial(mp.id, 'unit', e.target.value)
                        }
                        className="w-full appearance-none px-3 py-3 text-sm text-slate-700 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-teal-500"
                      >
                        <option value="kg">kg</option>
                        <option value="un">un</option>
                        <option value="L">L</option>
                      </select>
                      <ChevronDownIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    </div>
                  </div>

                  {/* Controle */}
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1.5">
                      Controle
                    </label>
                    <div className="relative">
                      <select
                        value={mp.controle}
                        onChange={(e) =>
                          updateMaterial(mp.id, 'controle', e.target.value)
                        }
                        className="w-full appearance-none px-3 py-3 text-sm text-slate-700 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-teal-500"
                      >
                        <option value={mp.controle}>{mp.controle}</option>
                        <option value="Lote 09013">Lote 09013</option>
                      </select>
                      <ChevronDownIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    </div>
                  </div>

                  {/* Local */}
                  <div className="col-span-2">
                    <label className="block text-xs font-medium text-slate-500 mb-1.5">
                      Local
                    </label>
                    <div className="relative">
                      <select
                        value={mp.local}
                        onChange={(e) =>
                          updateMaterial(mp.id, 'local', e.target.value)
                        }
                        className="w-full appearance-none px-3 py-3 text-sm text-slate-700 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-teal-500"
                      >
                        <option value="Galpão 1">Galpão 1</option>
                        <option value="Galpão 2">Galpão 2</option>
                      </select>
                      <ChevronDownIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
