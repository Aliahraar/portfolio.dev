import { skills } from '@/data/portfolio'

const colorMap: Record<string, { badge: string; label: string; border: string }> = {
  purple: {
    badge: 'bg-purple-900/30 text-purple-400 hover:bg-purple-800/40',
    label: 'text-purple-400',
    border: 'border-purple-900/30 hover:border-purple-700/50',
  },
  green: {
    badge: 'bg-emerald-900/20 text-emerald-400 hover:bg-emerald-800/30',
    label: 'text-emerald-400',
    border: 'border-emerald-900/30 hover:border-emerald-700/50',
  },
  amber: {
    badge: 'bg-amber-900/20 text-amber-400 hover:bg-amber-800/30',
    label: 'text-amber-400',
    border: 'border-amber-900/30 hover:border-amber-700/50',
  },
}

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 px-6 max-w-5xl mx-auto">
      <SectionHeader number="01" title="Skills & Technologies" />

      <div className="grid md:grid-cols-3 gap-5 mt-10">
        {skills.map((group) => {
          const c = colorMap[group.color] ?? colorMap.purple
          return (
            <div
              key={group.category}
              className={`bg-[#111118] border rounded-xl p-5 transition-all duration-300 ${c.border}`}
            >
              <p className={`font-mono text-xs tracking-widest mb-4 ${c.label}`}>
                {group.category.toUpperCase()}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`px-3 py-1 rounded-md text-xs font-mono cursor-default transition-colors ${c.badge}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function SectionHeader({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="font-mono text-purple-600 text-sm">{number}.</span>
      <h2 className="text-2xl font-semibold text-slate-200">{title}</h2>
      <div className="flex-1 h-px bg-purple-900/30" />
    </div>
  )
}
