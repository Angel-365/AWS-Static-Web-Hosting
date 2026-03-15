import { Github, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-12 px-6 py-10 border-t border-white/10 text-center bg-brand-dark">
      <p className="text-slate-500 text-xs mb-4">© 2024 Angel Ida Khanye • AWS re/Start Graduate</p>
      <div className="flex justify-center space-x-6">
        <a href="#" className="text-slate-400 hover:text-primary transition-colors">
          <Linkedin className="w-5 h-5" />
          <span className="sr-only">LinkedIn</span>
        </a>
        <a href="#" className="text-slate-400 hover:text-primary transition-colors">
          <Github className="w-5 h-5" />
          <span className="sr-only">GitHub</span>
        </a>
        <a href="#" className="text-slate-400 hover:text-primary transition-colors">
          <Twitter className="w-5 h-5" />
          <span className="sr-only">Twitter</span>
        </a>
      </div>
    </footer>
  );
}
