import type { ReactNode } from 'react'

const VARIANT_STYLES = {
  warning: 'bg-amber-50 border-amber-200 text-amber-800',
  error: 'bg-red-50 border-red-200 text-red-700',
} as const

interface WarningBannerProps {
  variant: 'warning' | 'error'
  title: string
  children: ReactNode
}

export default function WarningBanner({ variant, title, children }: WarningBannerProps) {
  return (
    <div className={`border rounded-lg px-4 py-3 ${VARIANT_STYLES[variant]}`}>
      <p className="font-semibold">{title}</p>
      <p className="text-sm mt-1">{children}</p>
    </div>
  )
}
