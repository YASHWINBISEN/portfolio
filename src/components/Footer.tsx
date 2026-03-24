import { portfolioData } from "../data/portfolio";
import { Github, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  const { personal } = portfolioData;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <a href="#" className="text-2xl font-bold tracking-tighter text-white mb-2 block">
            YB<span className="text-violet-500">.</span>
          </a>
          <p className="text-slate-400 text-sm">
            &copy; {currentYear} {personal.name}. All rights reserved.
          </p>
        </div>

        <div className="flex gap-4">
          <a
            href={personal.github}
            target="_blank"
            rel="noreferrer"
            className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-violet-600 hover:text-white transition-colors"
          >
            <Github size={20} />
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noreferrer"
            className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-violet-600 hover:text-white transition-colors"
          >
            <Linkedin size={20} />
          </a>
          {/* Optional Twitter */}
          <a
            href="#"
            target="_blank"
            rel="noreferrer"
            className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-violet-600 hover:text-white transition-colors"
          >
            <Twitter size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
