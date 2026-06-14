import { experience } from '@/data/portfolio'
import { SectionHeader } from './SkillsSection'

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 px-6 max-w-5xl mx-auto">
      <SectionHeader number="03" title="Work Experience" />

      <div className="mt-10 relative">
        {/* Timeline line */}
        <div className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-purple-600/50 via-purple-800/30 to-transparent ml-0.5" />

        <div className="space-y-10">
          {experience.map((job, i) => (
            <div key={i} className="pl-8 relative">
              {/* Timeline dot */}
              <div
                className={`absolute left-0 top-1.5 w-2.5 h-2.5 rounded-full border-2 border-purple-600 ${
                  i === 0 ? 'bg-purple-600' : 'bg-[#0a0a0f]'
                }`}
              />

              <div className="bg-[#111118] border border-purple-900/20 hover:border-purple-700/30 rounded-xl p-5 transition-all duration-300">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <div>
                    <h3 className="text-base font-semibold text-slate-200">{job.title}</h3>
                    <p className="text-sm text-slate-500 mt-0.5">
                      {job.company} ·{' '}
                      <span className="text-slate-600 text-xs">{job.type}</span>
                    </p>
                  </div>
                  <span className="font-mono text-xs text-purple-500 bg-purple-900/20 px-3 py-1 rounded-full flex-shrink-0">
                    {job.period}
                  </span>
                </div>

                <p className="text-sm text-slate-400 leading-relaxed mb-4">
                  {job.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {job.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs text-slate-500 bg-slate-800/60 px-2.5 py-0.5 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
