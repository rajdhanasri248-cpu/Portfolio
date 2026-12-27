import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#050505] py-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
        <p className="text-zinc-300 font-medium">
          Designed with curiosity. Built with purpose.
        </p>

        <div className="flex items-center gap-6">
          <a href="#top" className="hover:text-white transition-colors">
            Top
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <span>© 2026 {PROFILE.name}</span>
        </div>
      </div>
    </footer>
  );
}
