import { motion } from "framer-motion";
import { Github, Linkedin, FileText } from "lucide-react";

function Navbar() {
  return (
    <div className="fixed top-6 left-0 right-0 z-50 px-6 pointer-events-none">
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-4xl mx-auto glass rounded-full px-6 py-3 flex justify-between items-center pointer-events-auto shadow-2xl shadow-black/[0.03]"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-white font-black text-lg font-display">F</span>
          </div>
          <h1 className="text-xl font-black tracking-tighter font-display hidden sm:block">FARIS.</h1>
        </div>

        <div className="hidden md:flex items-center gap-8 text-[13px] font-bold uppercase tracking-widest text-zinc-500">
          <a href="#about" className="hover:text-zinc-900 transition-colors">About</a>
          <a href="#projects" className="hover:text-zinc-900 transition-colors">Projects</a>
          <a href="#contact" className="hover:text-zinc-900 transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-3 pr-4 border-r border-black/[0.05]">
            <a href="https://github.com/farisabqari" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-zinc-900 transition-colors">
              <Github size={18} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-zinc-900 transition-colors">
              <Linkedin size={18} />
            </a>
          </div>
          <a 
            href="https://drive.google.com/file/d/17vSde1bzHSux5O8yHSqZoxxuRXBpFAvQ/view?usp=sharing" 
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-zinc-900 text-white px-5 py-2.5 rounded-full text-[11px] font-black uppercase tracking-wider hover:bg-zinc-800 transition-all shadow-xl shadow-zinc-900/20"
          >
            <FileText size={14} />
            Resume
          </a>
        </div>
      </motion.nav>
    </div>
  );
}

export default Navbar;