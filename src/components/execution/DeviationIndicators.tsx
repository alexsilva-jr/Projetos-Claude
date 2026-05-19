import { TrendingUpIcon, TrendingDownIcon, MinusIcon } from 'lucide-react'

interface DeviationItem { label: string; planned: number; actual: number; unit: string; category: 'time' | 'material' | 'quality' | 'cost' }

const deviationData: DeviationItem[] = [
  { label: 'Tempo de Setup', planned: 30, actual: 38, unit: 'min', category: 'time' },
  { label: 'Tempo de Usinagem', planned: 120, actual: 134, unit: 'min', category: 'time' },
  { label: 'Consumo de Aço Inox', planned: 12.5, actual: 13.2, unit: 'kg', category: 'material' },
  { label: 'Consumo de Fluido', planned: 2.0, actual: 1.8, unit: 'L', category: 'material' },
  { label: 'Índice de Rejeição', planned: 2.0, actual: 4.5, unit: '%', category: 'quality' },
  { label: 'Custo Operacional', planned: 850, actual: 920, unit: 'R$', category: 'cost' },
]

function DeviationBar({ item }: { item: DeviationItem }) {
  const deviation = ((item.actual - item.planned) / item.planned) * 100
  const isPositive = deviation > 0
  const isNeutral = Math.abs(deviation) < 1
  const isNegativeImpact = isPositive
  const barWidth = Math.min(Math.abs(deviation) * 2, 100)
  const TrendIcon = isNeutral ? MinusIcon : isPositive ? TrendingUpIcon : TrendingDownIcon
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendIcon className={`w-3.5 h-3.5 flex-shrink-0 ${isNeutral ? 'text-slate-400' : isNegativeImpact ? 'text-red-500' : 'text-green-500'}`} />
          <span className="text-xs text-slate-600 font-medium">{item.label}</span>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className="text-slate-400">Prev: <span className="text-slate-600 font-medium">{item.planned}{item.unit}</span></span>
          <span className="text-slate-400">Real: <span className={`font-semibold ${isNeutral ? 'text-slate-600' : isNegativeImpact ? 'text-red-600' : 'text-green-600'}`}>{item.actual}{item.unit}</span></span>
          <span className={`font-bold tabular-nums w-14 text-right ${isNeutral ? 'text-slate-500' : isNegativeImpact ? 'text-red-600' : 'text-green-600'}`}>{isPositive ? '+' : ''}{deviation.toFixed(1)}%</span>
        </div>
      </div>
      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all duration-700 ${isNeutral ? 'bg-slate-300' : isNegativeImpact ? 'bg-red-400' : 'bg-green-400'}`} style={{ width: `${barWidth}%` }} />
      </div>
    </div>
  )
}

export function DeviationIndicators() {
  const timeItems = deviationData.filter(d => d.category === 'time')
  const materialItems = deviationData.filter(d => d.category === 'material')
  const otherItems = deviationData.filter(d => d.category === 'quality' || d.category === 'cost')
  return (
    <div className="space-y-4">
      <div><h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2.5">Tempo</h4><div className="space-y-3">{timeItems.map(item => <DeviationBar key={item.label} item={item} />)}</div></div>
      <div className="border-t border-slate-100 pt-4"><h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2.5">Materiais</h4><div className="space-y-3">{materialItems.map(item => <DeviationBar key={item.label} item={item} />)}</div></div>
      <div className="border-t border-slate-100 pt-4"><h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2.5">Qualidade & Custo</h4><div className="space-y-3">{otherItems.map(item => <DeviationBar key={item.label} item={item} />)}</div></div>
    </div>
  )
}
