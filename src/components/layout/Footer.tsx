import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black py-12 md:py-16">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start">
          <span className="font-bold text-xl tracking-tighter mb-2">BBS.</span>
          <p className="text-zinc-500 text-sm max-w-xs text-center md:text-left">
            Building scalable data platforms and real-time streaming architectures.
          </p>
        </div>

        <div className="flex items-center gap-6">
          <a
            href="https://github.com/BibhuS"
            target="_blank"
            rel="noreferrer"
            className="text-zinc-400 hover:text-white transition-colors"
          >
            <span className="sr-only">GitHub</span>
            <Github size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/bibhu-bhushan-sinha/"
            target="_blank"
            rel="noreferrer"
            className="text-zinc-400 hover:text-white transition-colors"
          >
            <span className="sr-only">LinkedIn</span>
            <Linkedin size={20} />
          </a>
          <a
            href="mailto:bibhu@example.com"
            className="text-zinc-400 hover:text-white transition-colors"
          >
            <span className="sr-only">Email</span>
            <Mail size={20} />
          </a>
        </div>
      </div>
      <div className="container mx-auto px-6 md:px-12 mt-8 md:mt-12 text-center text-xs text-zinc-600">
        &copy; {new Date().getFullYear()} Bibhu Bhushan Sinha. All rights reserved.
      </div>
    </footer>
  );
}
