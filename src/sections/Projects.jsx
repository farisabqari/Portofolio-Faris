import { projects } from "../data/projects";
import { motion } from "framer-motion";
import { Github, ExternalLink, Code } from "lucide-react";

function Projects() {
    return (
        <section id="projects" className="py-40 px-6 bg-transparent">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-10">
                    <div className="max-w-2xl">
                        <motion.h2 
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-black tracking-tighter text-zinc-950 mb-6 font-display"
                        >
                            SELECTED WORKS
                        </motion.h2>
                        <motion.p 
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-zinc-500 text-lg md:text-xl font-medium leading-relaxed"
                        >
                            Bridging the gap between raw data and meaningful human experiences through advanced machine learning.
                        </motion.p>
                    </div>
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-3 text-zinc-400 text-[11px] font-black uppercase tracking-[0.3em] bg-white/50 backdrop-blur-sm px-6 py-3 rounded-full border border-black/[0.03] shadow-sm"
                    >
                        <Code size={16} className="text-zinc-900" />
                        {projects.length} PROJECTS TOTAL
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, ease: [0.16, 1, 0.3, 1], duration: 0.8 }}
                            className={`group relative glass rounded-5xl overflow-hidden shadow-2xl shadow-black/[0.02] hover:shadow-black/[0.05] transition-all duration-500 ${
                                index === 0 ? "md:col-span-8" : index === 1 ? "md:col-span-4" : "md:col-span-12"
                            }`}
                        >
                            <div className="flex flex-col h-full">
                                {/* IMAGE CONTAINER */}
                                <div className={`overflow-hidden bg-zinc-50 relative ${index === 2 ? "aspect-[21/9]" : "aspect-[16/10]"}`}>
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                                    />
                                    <div className="absolute inset-0 bg-zinc-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[2px]">
                                        <div className="bg-white text-zinc-950 w-16 h-16 rounded-full flex items-center justify-center shadow-2xl scale-50 group-hover:scale-100 transition-transform duration-500">
                                            <ExternalLink size={24} />
                                        </div>
                                    </div>
                                </div>

                                {/* CONTENT */}
                                <div className="p-8 md:p-14">
                                    <div className="flex flex-wrap gap-2 mb-8">
                                        {project.tech.map((t, i) => (
                                            <span key={i} className="text-[10px] font-black uppercase tracking-widest px-4 py-1.5 bg-zinc-900 text-white rounded-full">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                    
                                    <h3 className="text-3xl md:text-4xl font-black mb-6 text-zinc-950 font-display tracking-tighter leading-none">
                                        {project.title}
                                    </h3>
                                    
                                    <p className="text-zinc-500 text-lg md:text-xl font-medium leading-relaxed mb-10 max-w-3xl">
                                        {project.desc}
                                    </p>

                                    <div className="flex items-center gap-8 border-t border-black/[0.05] pt-10">
                                        <a href={project.articleUrl} target="_blank" rel="noreferrer" className="group/link flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.2em] text-zinc-950">
                                            <div className="w-10 h-10 bg-zinc-950 rounded-full flex items-center justify-center text-white group-hover/link:scale-110 transition-transform duration-500">
                                                <ExternalLink size={16} />
                                            </div>
                                            Read Full Article
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;