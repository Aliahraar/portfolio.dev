'use client'

import { useEffect, useState } from 'react'
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react'
import { personalInfo } from '@/data/portfolio'

const roles = [
  'Full-Stack Developer',
  'Laravel Engineer',
  'Next.js Developer',
  'API Architect',
]

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout: NodeJS.Timeout

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setRoleIndex((i) => (i + 1) % roles.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, deleting, roleIndex])

  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center px-6 pt-20 pb-12 max-w-5xl mx-auto"
    >
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <div className="animate-[slideUp_0.8s_ease_forwards]">
          <p className="font-mono text-purple-500 text-sm mb-4 tracking-widest">
            // Hello, World!
          </p>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
            I&apos;m{' '}
            <span className="gradient-text">{personalInfo.name}</span>
          </h1>

          <h2 className="text-xl md:text-2xl font-mono text-slate-400 mb-6 h-8">
            <span className="text-purple-400">{displayed}</span>
            <span className="animate-[blink_1.2s_step-start_infinite] text-purple-500">|</span>
          </h2>

          <p className="text-slate-400 leading-relaxed mb-8 max-w-lg text-base">
            {personalInfo.tagline}. I love building things that live on the internet —
            from <span className="text-purple-400 font-medium">RESTful APIs</span> and
            database architecture to <span className="text-emerald-400 font-medium">
            responsive UIs</span> and smooth user experiences.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 mb-8">
            <a
              href="#projects"
              className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 glow"
            >
              View Projects
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="border border-purple-600/50 text-purple-400 hover:border-purple-400 hover:text-purple-300 px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-200"
            >
              Contact Me
            </a>
          </div>

          {/* Social */}
          <div className="flex gap-5">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-purple-400 transition-colors"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-purple-400 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-slate-500 hover:text-purple-400 transition-colors"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Code Card */}
        <div className="bg-[#111118] border border-purple-900/40 rounded-2xl overflow-hidden shadow-2xl shadow-purple-900/10">
          {/* Window bar */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-purple-900/20 bg-[#0d0d15]">
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <div className="w-3 h-3 rounded-full bg-green-500/70" />
            <span className="ml-3 font-mono text-xs text-slate-600">developer.ts</span>
          </div>
          <div className="p-6 font-mono text-sm leading-8">
            <div>
              <span className="text-purple-400">const</span>{' '}
              <span className="text-slate-200">developer</span>{' '}
              <span className="text-slate-500">=</span>{' '}
              <span className="text-slate-400">{'{'}</span>
            </div>
            <div className="pl-6">
              <span className="text-emerald-400">name</span>
              <span className="text-slate-500">:</span>{' '}
              <span className="text-amber-300">&quot;{personalInfo.name}&quot;</span>
              <span className="text-slate-500">,</span>
            </div>
            <div className="pl-6">
              <span className="text-emerald-400">location</span>
              <span className="text-slate-500">:</span>{' '}
              <span className="text-amber-300">&quot;{personalInfo.location}&quot;</span>
              <span className="text-slate-500">,</span>
            </div>
            <div className="pl-6">
              <span className="text-emerald-400">stack</span>
              <span className="text-slate-500">:</span>{' '}
              <span className="text-slate-400">[</span>
              <span className="text-amber-300">&quot;Laravel&quot;</span>
              <span className="text-slate-500">,</span>{' '}
              <span className="text-amber-300">&quot;Next.js&quot;</span>
              <span className="text-slate-400">]</span>
              <span className="text-slate-500">,</span>
            </div>
            <div className="pl-6">
              <span className="text-emerald-400">available</span>
              <span className="text-slate-500">:</span>{' '}
              <span className="text-purple-400">
                {personalInfo.available ? 'true' : 'false'}
              </span>
              <span className="text-slate-500">,</span>
            </div>
            <div>
              <span className="text-slate-400">{'}'}</span>
            </div>
            <div className="mt-4 text-slate-600 text-xs">
              {personalInfo.available && (
                <span className="text-emerald-400/70">
                  {'// '}
                  <span className="inline-flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse inline-block" />
                    Open to new opportunities
                  </span>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="flex justify-center mt-16">
        <a
          href="#skills"
          className="text-slate-600 hover:text-purple-400 transition-colors animate-bounce"
          aria-label="Scroll down"
        >
          <ArrowDown size={20} />
        </a>
      </div>
    </section>
  )
}
