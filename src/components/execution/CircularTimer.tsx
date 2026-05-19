import { useEffect, useState } from 'react'
import { PlayIcon, PauseIcon, RotateCcwIcon } from 'lucide-react'

interface CircularTimerProps {
  plannedSeconds: number
  initialElapsed?: number
  isRunning?: boolean
  onStateChange?: (running: boolean, elapsed: number) => void
}

export function CircularTimer({ plannedSeconds, initialElapsed = 0, isRunning: externalRunning, onStateChange }: CircularTimerProps) {
  const [elapsed, setElapsed] = useState(initialElapsed)
  const [running, setRunning] = useState(externalRunning ?? false)
  const radius = 72
  const circumference = 2 * Math.PI * radius
  const progress = Math.min(elapsed / plannedSeconds, 1)
  const isOvertime = elapsed > plannedSeconds
  const dashOffset = circumference - progress * circumference
  const overtimeSeconds = isOvertime ? elapsed - plannedSeconds : 0
  const overtimeProgress = Math.min(overtimeSeconds / (plannedSeconds * 0.5), 1)
  const overtimeDashOffset = circumference - overtimeProgress * circumference

  useEffect(() => {
    if (!running) return
    const interval = setInterval(() => {
      setElapsed(prev => { const next = prev + 1; onStateChange?.(true, next); return next })
    }, 1000)
    return () => clearInterval(interval)
  }, [running, onStateChange])

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    const s = seconds % 60
    if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }

  const handleToggle = () => { const next = !running; setRunning(next); onStateChange?.(next, elapsed) }
  const handleReset = () => { setRunning(false); setElapsed(0); onStateChange?.(false, 0) }
  const deviationPct = ((elapsed - plannedSeconds) / plannedSeconds) * 100

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <svg width="180" height="180" className="-rotate-90">
          <circle cx="90" cy="90" r={radius} fill="none" stroke="#e2e8f0" strokeWidth="10" />
          <circle cx="90" cy="90" r={radius} fill="none" stroke={isOvertime ? '#ef4444' : '#2563eb'} strokeWidth="10" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={isOvertime ? 0 : dashOffset} style={{ transition: 'stroke-dashoffset 0.5s ease, stroke 0.3s ease' }} />
          {isOvertime && <circle cx="90" cy="90" r={radius} fill="none" stroke="#ef4444" strokeWidth="10" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={overtimeDashOffset} opacity="0.4" style={{ transition: 'stroke-dashoffset 0.5s ease' }} />}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-2xl font-bold tabular-nums tracking-tight ${isOvertime ? 'text-red-600' : 'text-slate-800'}`}>{formatTime(elapsed)}</span>
          <span className="text-xs text-slate-500 mt-0.5">{isOvertime ? 'Excedido' : 'Decorrido'}</span>
          {running && <span className="flex items-center gap-1 mt-1"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" /><span className="text-xs text-blue-600 font-medium">Ativo</span></span>}
        </div>
      </div>
      <div className="flex items-center gap-4 text-sm">
        <div className="text-center"><p className="text-xs text-slate-500">Previsto</p><p className="font-semibold text-slate-700">{formatTime(plannedSeconds)}</p></div>
        <div className="w-px h-8 bg-slate-200" />
        <div className="text-center"><p className="text-xs text-slate-500">Desvio</p><p className={`font-semibold tabular-nums ${deviationPct > 0 ? 'text-red-600' : 'text-green-600'}`}>{deviationPct > 0 ? '+' : ''}{deviationPct.toFixed(1)}%</p></div>
        <div className="w-px h-8 bg-slate-200" />
        <div className="text-center"><p className="text-xs text-slate-500">Restante</p><p className={`font-semibold ${isOvertime ? 'text-red-600' : 'text-slate-700'}`}>{isOvertime ? `+${formatTime(overtimeSeconds)}` : formatTime(plannedSeconds - elapsed)}</p></div>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={handleToggle} className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${running ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-sm shadow-amber-200' : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-200'}`}>
          {running ? <><PauseIcon className="w-4 h-4" />Pausar</> : <><PlayIcon className="w-4 h-4" />Iniciar</>}
        </button>
        <button onClick={handleReset} className="flex items-center gap-1.5 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"><RotateCcwIcon className="w-3.5 h-3.5" /></button>
      </div>
    </div>
  )
}
