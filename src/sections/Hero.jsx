import { motion } from "framer-motion";
import { ArrowRight, BarChart2, Brain } from "lucide-react";

function Hero() {
    return (
        <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-transparent relative overflow-hidden pt-20">
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-5xl z-10"
            >
                {/* TOP PILL */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className="inline-flex items-center gap-2 bg-white/50 backdrop-blur-md border border-black/[0.03] px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em] mb-10 text-zinc-400 shadow-sm"
                >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                    Available for new projects
                </motion.div>

                <h1 className="text-5xl md:text-[6.5rem] font-black tracking-tighter mb-8 leading-[0.95] text-zinc-950 font-display">
                    ELEVATING DATA <br />
                    <span className="text-zinc-300">INTO ART.</span>
                </h1>

                <p className="text-lg md:text-2xl text-zinc-500 font-medium tracking-tight max-w-2xl mx-auto mb-14 leading-relaxed">
                    Data Scientist & Analyst specialized in crafting high-impact insights with state-of-the-art AI.
                </p>

                <div className="flex flex-wrap gap-6 justify-center">
                    <a href="#projects" className="group bg-zinc-900 text-white px-10 py-5 rounded-full font-black text-sm uppercase tracking-widest hover:scale-105 active:scale-95 transition-all flex items-center gap-3 shadow-2xl shadow-zinc-900/40">
                        Explore Work
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                    <a href="#contact" className="glass px-10 py-5 rounded-full font-black text-sm uppercase tracking-widest hover:bg-white transition-all text-zinc-900">
                        Let's Talk
                    </a>
                </div>
            </motion.div>

            {/* FLOATING ELEMENTS */}
            <motion.div 
                animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 left-[5%] hidden xl:flex items-center gap-4 glass p-6 rounded-[2rem] shadow-2xl"
            >
                <div className="w-14 h-14 bg-zinc-950 rounded-2xl flex items-center justify-center text-white shadow-xl">
                    <BarChart2 size={24} />
                </div>
                <div className="text-left">
                    <p className="text-[11px] font-black text-zinc-400 uppercase tracking-[0.2em]">Insights</p>
                    <p className="text-lg font-black text-zinc-900 font-display">Predictive Analytics</p>
                </div>
            </motion.div>

            <motion.div 
                animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-1/4 right-[5%] hidden xl:flex items-center gap-4 glass p-6 rounded-[2rem] shadow-2xl"
            >
                <div className="w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center text-white shadow-xl">
                    <Brain size={24} />
                </div>
                <div className="text-left">
                    <p className="text-[11px] font-black text-zinc-400 uppercase tracking-[0.2em]">Artificial</p>
                    <p className="text-lg font-black text-zinc-900 font-display">Deep Learning</p>
                </div>
            </motion.div>
        </section>
    );
}

export default Hero;