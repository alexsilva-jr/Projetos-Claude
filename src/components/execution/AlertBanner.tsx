import { useState } from 'react'
import { AlertTriangleIcon, InfoIcon, CheckCircleIcon, XCircleIcon, XIcon } from 'lucide-react'

type AlertType = 'warning' | 'info' | 'success' | 'error'

interface AlertBannerProps {
  type: AlertType
  title: string
  message: string
  dismissible?: boolean
  onDismiss?: () => void
}

const alertConfig = {
  warning: { containerClass: 'bg-amber-50 border-amber-300 border-l-amber-500', iconClass: 'text-amber-500', titleClass: 'text-amber-800', messageClass: 'text-amber-700', Icon: AlertTriangleIcon },
  info: { containerClass: 'bg-blue-50 border-blue-200 border-l-blue-500', iconClass: 'text-blue-500', titleClass: 'text-blue-800', messageClass: 'text-blue-700', Icon: InfoIcon },
  success: { containerClass: 'bg-green-50 border-green-200 border-l-green-500', iconClass: 'text-green-500', titleClass: 'text-green-800', messageClass: 'text-green-700', Icon: CheckCircleIcon },
  error: { containerClass: 'bg-red-50 border-red-200 border-l-red-500', iconClass: 'text-red-500', titleClass: 'text-red-800', messageClass: 'text-red-700', Icon: XCircleIcon },
}

export function AlertBanner({ type, title, message, dismissible = true, onDismiss }: AlertBannerProps) {
  const [dismissed, setDismissed] = useState(false)
  const config = alertConfig[type]
  const { Icon } = config
  if (dismissed) return null
  const handleDismiss = () => { setDismissed(true); onDismiss?.() }
  return (
    <div className={`flex items-start gap-3 px-4 py-3 rounded-lg border border-l-4 ${config.containerClass}`} role="alert">
      <Icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${config.iconClass}`} />
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-semibold ${config.titleClass}`}>{title}</p>
        <p className={`text-xs mt-0.5 ${config.messageClass}`}>{message}</p>
      </div>
      {dismissible && (
        <button onClick={handleDismiss} className={`flex-shrink-0 p-0.5 rounded hover:bg-black/5 transition-colors ${config.iconClass}`}>
          <XIcon className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  )
}
