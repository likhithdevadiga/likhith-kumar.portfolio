import { useEffect, useMemo, useRef, useState } from 'react'
import { Search } from 'lucide-react'

export type Item = { label: string; group: string; run: () => void }

export default function Palette({ open, onClose, items }: { open: boolean; onClose: () => void; items: Item[] }) {
  const [q, setQ] = useState(''); const [sel, setSel] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const list = useMemo(() => items.filter((i) => (i.label + ' ' + i.group).toLowerCase().includes(q.toLowerCase())), [items, q])
  useEffect(() => { if (open) { setQ(''); setSel(0); setTimeout(() => input.current?.focus(), 0) } }, [open])
  useEffect(() => setSel(0), [q])
  if (!open) return null
  const pick = (i?: Item) => { if (i) { onClose(); i.run() } }
  const key = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose()
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, list.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)) }
    if (e.key === 'Enter') pick(list[sel])
  }
  return (
    <div className="overlay" onMouseDown={onClose}>
      <div className="palette" role="dialog" aria-modal="true" aria-label="Command palette" onMouseDown={(e) => e.stopPropagation()} onKeyDown={key}>
        <div className="pal-in"><Search size={16} /><input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search sections, projects, skills, contact…" aria-label="Search" /></div>
        <ul role="listbox">
          {list.length === 0 && <li className="empty">No results</li>}
          {list.map((i, n) => (
            <li key={i.group + i.label} role="option" aria-selected={n === sel} className={n === sel ? 'on' : ''} onMouseEnter={() => setSel(n)} onClick={() => pick(i)}>
              <span>{i.label}</span><em>{i.group}</em>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
