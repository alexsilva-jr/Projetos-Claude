type StatusType = 'em_andamento' | 'pendente' | 'concluido' | 'pausado' | 'atrasado' | 'cancelado' | 'aguardando'

interface StatusBadgeProps {
  status: StatusType
  size?: 'sm' | 'md'
}

const statusConfig: Record<StatusType, { label: string; className: string }> = {
  em_andamento: { label: 'Em Andamento', className: 'bg-blue-100 text-blue-700 border border-blue-200' },
  pendente: { label: 'Pendente', className: 'bg-amber-100 text-amber-700 border border-amber-200' },
  concluido: { label: 'Concluído', className: 'bg-green-100 text-green-700 border border-green-200' },
  pausado: { label: 'Pausado', className: 'bg-slate-100 text-slate-600 border border-slate-200' },
  atrasado: { label: 'Atrasado', className: 'bg-red-100 text-red-700 border border-red-200' },
  cancelado: { label: 'Cancelado', className: 'bg-rose-100 text-rose-600 border border-rose-200' },
  aguardando: { label: 'Aguardando', className: 'bg-purple-100 text-purple-700 border border-purple-200' },
}

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const config = statusConfig[status]
  const sizeClass = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-xs px-2.5 py-1'
  return (
    <span className={`inline-flex items-center font-medium rounded-full whitespace-nowrap ${sizeClass} ${config.className}`}>
      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
        status === 'em_andamento' ? 'bg-blue-500 animate-pulse' :
        status === 'concluido' ? 'bg-green-500' :
        status === 'atrasado' ? 'bg-red-500' :
        status === 'pendente' ? 'bg-amber-500' :
        status === 'pausado' ? 'bg-slate-400' :
        status === 'aguardando' ? 'bg-purple-500' : 'bg-rose-500'
      }`} />
      {config.label}
    </span>
  )
}
