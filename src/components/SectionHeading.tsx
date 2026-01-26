import type { ReactNode } from 'react'

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
}: {
  eyebrow?: ReactNode
  title: ReactNode
  subtitle?: ReactNode
  align?: 'left' | 'center'
}) {
  const alignClass = align === 'center' ? 'text-center' : 'text-left'
  const subtitleClass = align === 'center' ? 'mx-auto' : ''

  return (
    <div className={alignClass}>
      {eyebrow ? (
        <div className="text-sm font-semibold text-indigo-700">{eyebrow}</div>
      ) : null}
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h2>
      {subtitle ? (
        <p className={`mt-3 max-w-2xl text-sm text-slate-600 sm:text-base ${subtitleClass}`}>
          {subtitle}
        </p>
      ) : null}
    </div>
  )
}

