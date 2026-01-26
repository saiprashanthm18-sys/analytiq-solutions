export type TimelineStep = {
  title: string
  description: string
}

export default function Timeline({ steps }: { steps: TimelineStep[] }) {
  return (
    <ol className="relative border-l border-slate-200">
      {steps.map((s, idx) => (
        <li key={s.title} className="ml-6 pb-10 last:pb-0">
          <span className="absolute -left-3 flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-xs font-semibold text-white ring-4 ring-indigo-100">
            {idx + 1}
          </span>
          <div className="text-base font-semibold text-slate-900">{s.title}</div>
          <div className="mt-2 text-sm text-slate-600">{s.description}</div>
        </li>
      ))}
    </ol>
  )
}

