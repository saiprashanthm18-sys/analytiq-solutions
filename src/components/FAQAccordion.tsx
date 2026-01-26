import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { FiChevronDown } from 'react-icons/fi'
import { cn } from '../lib/cn'

export type FAQItem = { q: string; a: string }

export default function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      {items.map((it, idx) => {
        const isOpen = openIdx === idx
        return (
          <div key={it.q} className="p-5">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 text-left"
              onClick={() => setOpenIdx((cur) => (cur === idx ? null : idx))}
            >
              <div className="text-sm font-semibold text-slate-900 sm:text-base">{it.q}</div>
              <FiChevronDown className={cn('shrink-0 text-slate-500', isOpen && 'rotate-180')} />
            </button>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 text-sm text-slate-600">{it.a}</div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

