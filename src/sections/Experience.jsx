import { motion } from "framer-motion";
import { Briefcase, Calendar, ChevronRight } from "lucide-react";

function Experience() {
    const experiences = [
        {
            title: "Backend Intern",
            company: "KPPN Yogyakarta",
            date: "June 2025 - August 2025",
            tasks: [
                "Create Use Cases & Diagrams",
                "Build application backend",
                "Design system database",
                "Create UI/UX designs"
            ],
            logo: "/images/Logo.png"
        },
        // Add more if needed
    ];

    return (
        <section id="experience" className="py-40 px-6 bg-transparent">
            <div className="max-w-6xl mx-auto">
                <motion.h2 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-black mb-24 tracking-tighter text-zinc-950 flex items-center gap-6 font-display"
                >
                    <span className="w-16 h-1 bg-zinc-950 rounded-full" />
                    CAREER PATH
                </motion.h2>

                <div className="space-y-24">
                    {experiences.map((exp, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="group relative grid md:grid-cols-12 gap-10 items-start"
                        >
                            {/* DATE COLUMN */}
                            <div className="md:col-span-3 pt-4">
                                <div className="flex items-center gap-3 text-zinc-400 text-[10px] font-black uppercase tracking-[0.2em] glass px-6 py-3 rounded-full inline-flex shadow-sm">
                                    <Calendar size={14} className="text-zinc-950" />
                                    {exp.date}
                                </div>
                            </div>

                            {/* CONTENT COLUMN */}
                            <div className="md:col-span-9 glass p-10 md:p-14 rounded-5xl shadow-2xl shadow-black/[0.02] hover:shadow-black/[0.05] transition-all duration-700 relative overflow-hidden">
                                <div className="absolute -top-10 -right-10 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity duration-700 group-hover:scale-110">
                                    <Briefcase size={200} />
                                </div>

                                <div className="flex flex-col sm:flex-row sm:items-center gap-8 mb-12 relative z-10">
                                    <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-xl border border-black/[0.03] shrink-0 group-hover:scale-110 transition-transform duration-500">
                                        <img src={exp.logo} alt={exp.company} className="w-12 h-12 object-contain" />
                                    </div>
                                    <div>
                                        <h3 className="text-3xl font-black text-zinc-950 mb-2 font-display tracking-tight">{exp.title}</h3>
                                        <p className="text-zinc-500 text-lg font-bold uppercase tracking-widest text-xs">{exp.company}</p>
                                    </div>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-6 relative z-10">
                                    {exp.tasks.map((task, idx) => (
                                        <div key={idx} className="flex items-start gap-4 text-zinc-500 font-medium">
                                            <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-zinc-950 shrink-0" />
                                            <p className="text-sm md:text-base">{task}</p>
                                        </div>
                                    ))}
                                </div>
                                
                                <motion.div 
                                    whileHover={{ x: 5 }}
                                    className="mt-12 pt-10 border-t border-black/[0.05] flex items-center gap-3 text-zinc-950 font-black text-[11px] uppercase tracking-[0.2em] cursor-pointer"
                                >
                                    Detailed Role Analysis
                                    <ChevronRight size={16} />
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Experience;