import { useEffect, useState } from 'react'
import { UserCircleIcon, WifiIcon, ClockIcon, BellIcon, SettingsIcon } from 'lucide-react'

export function StatusFooter() {
  const [currentTime, setCurrentTime] = useState(new Date())
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])
  const formatTime = (date: Date) => date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  const formatDate = (date: Date) => date.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' })
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 bg-slate-800 border-t border-slate-700 px-4 py-2">
      <div className="flex items-center justify-between max-w-full">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="relative">
              <UserCircleIcon className="w-6 h-6 text-slate-300" />
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-slate-800" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white leading-tight">Carlos Mendes</p>
              <p className="text-xs text-slate-400 leading-tight">Operador CNC · Turno A</p>
            </div>
          </div>
          <div className="w-px h-6 bg-slate-600" />
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">OP Ativa:</span>
            <span className="text-xs font-mono font-semibold text-blue-400">OP-2024-0847</span>
            <span className="flex items-center gap-1 text-xs text-green-400">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />Em Execução
            </span>
          </div>
        </div>
        <div className="hidden lg:flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-xs text-slate-400"><span className="text-slate-500">Setor:</span><span className="text-slate-300 font-medium">Usinagem CNC</span></div>
          <div className="w-px h-4 bg-slate-600" />
          <div className="flex items-center gap-1.5 text-xs text-slate-400"><span className="text-slate-500">Máquina:</span><span className="text-green-400 font-medium">CNC-03 ● Operando</span></div>
          <div className="w-px h-4 bg-slate-600" />
          <div className="flex items-center gap-1.5 text-xs text-slate-400"><span className="text-slate-500">Turno:</span><span className="text-slate-300 font-medium">A · 06:00–14:00</span></div>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative flex items-center gap-1 text-slate-400 hover:text-white transition-colors">
            <BellIcon className="w-4 h-4" />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center font-bold leading-none">2</span>
          </button>
          <div className="w-px h-4 bg-slate-600" />
          <div className="flex items-center gap-1.5 text-xs text-green-400"><WifiIcon className="w-3.5 h-3.5" /><span>Online</span></div>
          <div className="w-px h-4 bg-slate-600" />
          <div className="flex items-center gap-1.5 text-xs">
            <ClockIcon className="w-3.5 h-3.5 text-slate-400" />
            <div className="text-right">
              <p className="text-white font-mono font-semibold leading-tight">{formatTime(currentTime)}</p>
              <p className="text-slate-500 leading-tight capitalize">{formatDate(currentTime)}</p>
            </div>
          </div>
          <div className="w-px h-4 bg-slate-600" />
          <button className="text-slate-400 hover:text-white transition-colors"><SettingsIcon className="w-4 h-4" /></button>
        </div>
      </div>
    </footer>
  )
}
