import { Mail, Github, Linkedin, MapPin } from 'lucide-react'
import { personalInfo } from '@/data/portfolio'

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 px-6 max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <p className="font-mono text-purple-500 text-sm mb-3 tracking-widest">// What&apos;s Next?</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
        <p className="text-slate-400 max-w-md mx-auto leading-relaxed text-sm">
          I&apos;m currently open to new opportunities. Whether you have a project in mind,
          a question, or just want to connect — my inbox is always open.
        </p>
      </div>

      <div className="flex flex-col items-center gap-6">
        <a
          href={`mailto:${personalInfo.email}`}
          className="group bg-purple-600 hover:bg-purple-500 text-white px-8 py-3 rounded-lg text-sm font-medium transition-all duration-200 glow flex items-center gap-2"
        >
          <Mail size={16} />
          Say Hello
        </a>

        <div className="flex items-center gap-1 text-slate-600 text-xs font-mono">
          <MapPin size={12} />
          {personalInfo.location}
        </div>

        <div className="flex gap-6 mt-2">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-purple-400 transition-colors flex items-center gap-2 text-sm"
          >
            <Github size={16} />
            GitHub
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-purple-400 transition-colors flex items-center gap-2 text-sm"
          >
            <Linkedin size={16} />
            LinkedIn
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="text-slate-500 hover:text-purple-400 transition-colors flex items-center gap-2 text-sm"
          >
            <Mail size={16} />
            Email
          </a>
        </div>
      </div>

      <footer className="mt-20 text-center border-t border-purple-900/20 pt-8">
        <p className="font-mono text-xs text-slate-700">
          Designed & Built by{' '}
          <span className="text-purple-600">{personalInfo.name}</span>
          {' '}· Built with{' '}
          <span className="text-slate-600">Next.js</span> &{' '}
          <span className="text-slate-600">Tailwind CSS</span>
        </p>
      </footer>
    </section>
  )
}
