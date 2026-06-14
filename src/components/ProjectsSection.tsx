'use client'

import { useState } from 'react'
import { Github, ExternalLink } from 'lucide-react'
import { projects } from '@/data/portfolio'
import { SectionHeader } from './SkillsSection'
import ProjectGalleryModal from './ProjectGalleryModal'

export default function ProjectsSection() {
  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => !p.featured)

  const [galleryImages, setGalleryImages] = useState<string[] | null>(null)

  return (
    <section id="projects" className="py-20 px-6 max-w-5xl mx-auto">
      <SectionHeader number="02" title="Featured Projects" />

      {/* ================= Featured Projects ================= */}
      <div className="mt-10 grid md:grid-cols-2 gap-5">
        {featured.map((project) => (
          <div
            key={project.title}
            className="group bg-[#111118] border border-purple-900/20 hover:border-purple-700/40 rounded-xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-purple-900/10 flex flex-col justify-between"
          >
            {/* Header */}
            <div>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{project.emoji}</span>
                  <h3 className="text-base font-semibold text-slate-200">
                    {project.title}
                  </h3>
                </div>

                {/* Icons */}
                <div className="flex gap-3 flex-shrink-0">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-500 hover:text-purple-400 transition-colors"
                      aria-label="GitHub"
                    >
                      <Github size={16} />
                    </a>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-500 hover:text-purple-400 transition-colors"
                      aria-label="Live demo"
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                {project.description}
              </p>

              {/* Image (Clickable Gallery) */}
              {project.images && (
                <button
                  onClick={() => setGalleryImages(project.images)}
                  className="w-full text-left group"
                >
                  <img
                    src={project.images[0]}
                    alt={project.title}
                    className="w-full h-48 object-cover rounded-lg border border-slate-800 group-hover:border-purple-500 transition"
                  />

                  <span className="text-xs text-slate-500 mt-2 inline-block">
                    Click to view gallery
                  </span>
                </button>
              )}
            </div>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mt-4">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="font-mono text-xs text-purple-400/80 bg-purple-900/15 px-2.5 py-1 rounded"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* ================= Other Projects ================= */}
      {others.length > 0 && (
        <>
          <h3 className="font-mono text-xs text-slate-600 tracking-widest uppercase mt-12 mb-5">
            Other Projects
          </h3>

          <div className="grid md:grid-cols-2 gap-4">
            {others.map((project) => (
              <div
                key={project.title}
                className="bg-[#111118] border border-slate-800/60 hover:border-purple-900/40 rounded-xl p-5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{project.emoji}</span>
                      <h4 className="text-sm font-medium text-slate-300">
                        {project.title}
                      </h4>
                    </div>

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-600 hover:text-purple-400 transition-colors"
                        aria-label="GitHub"
                      >
                        <Github size={14} />
                      </a>
                    )}
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed mb-3">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs text-slate-500 bg-slate-800/50 px-2 py-0.5 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ================= Modal ================= */}
      {galleryImages && (
        <ProjectGalleryModal
          images={galleryImages}
          onClose={() => setGalleryImages(null)}
        />
      )}
    </section>
  )
}