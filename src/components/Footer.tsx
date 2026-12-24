import { Mail } from 'lucide-react'
import { NAV_LINKS, PROFILE } from '../data/portfolio'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

export function Footer() {
  return (
    <footer className="relative border-t border-slate-200/80 py-10 dark:border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            © 2026 {PROFILE.name} All Rights Reserved.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="text-xs font-medium text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Render social links only when configured */}
        <div className="flex items-center gap-2.5">
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label={`Email ${PROFILE.name}`}
            className="glass-pill flex h-9 w-9 items-center justify-center rounded-full text-slate-600 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
          >
            <Mail className="h-4 w-4" />
          </a>

          {PROFILE.githubUrl && (
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="glass-pill flex h-9 w-9 items-center justify-center rounded-full text-slate-600 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
          )}

          {PROFILE.linkedinUrl && (
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="glass-pill flex h-9 w-9 items-center justify-center rounded-full text-slate-600 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </footer>
  )
}
