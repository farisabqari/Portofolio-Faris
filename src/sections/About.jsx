import { motion } from "framer-motion";
import { Award, Code2, Database, TrendingUp } from "lucide-react";

function About() {
    const stats = [
        { label: "Completed Projects", value: "10+", icon: <TrendingUp size={20} /> },
        { label: "BNSP Certified", value: "DS", icon: <Award size={20} /> },
        { label: "Data Processing", value: "SQL/PY", icon: <Database size={20} /> },
        { label: "Tech Stack", value: "AI/ML", icon: <Code2 size={20} /> },
    ];

    return (
        <section id="about" className="py-40 px-6 max-w-7xl mx-auto bg-transparent">
            <div className="grid lg:grid-cols-2 gap-24 items-center">
                {/* LEFT: TEXT */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h2 className="text-4xl md:text-5xl font-black mb-10 tracking-tighter text-zinc-950 flex items-center gap-6 font-display">
                        <span className="w-16 h-1 bg-zinc-950 rounded-full" />
                        BIOGRAPHY
                    </h2>

                    <div className="space-y-8 text-zinc-500 text-lg md:text-xl font-medium leading-relaxed mb-16">
                        <p>
                            I hold a degree in <span className="text-zinc-950 font-black">Information Technology</span> with a deep specialization
                            in Data Science and Artificial Intelligence. I focus on translating raw complexity into 
                            high-impact business intelligence.
                        </p>

                        <p>
                            With a focus on <span className="text-zinc-950 font-black italic">Python, Deep Learning, and Advanced Analytics</span>, 
                            I've spent years architecting AI solutions that don't just work, but scale.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        {stats.map((stat, i) => (
                            <motion.div 
                                key={i}
                                whileHover={{ y: -5, scale: 1.02 }}
                                className="p-8 glass rounded-4xl shadow-2xl shadow-black/[0.02] hover:shadow-black/[0.05] transition-all"
                            >
                                <div className="text-zinc-400 mb-6">{stat.icon}</div>
                                <p className="text-3xl font-black text-zinc-950 mb-1 font-display tracking-tight">{stat.value}</p>
                                <p className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em]">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* RIGHT: IMAGE CARD */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="relative group max-w-md mx-auto"
                >
                    <div className="absolute -inset-6 bg-zinc-100 rounded-5xl -z-10 group-hover:bg-zinc-200 transition-colors duration-500" />
                    <div className="relative overflow-hidden rounded-5xl bg-white p-5 shadow-2xl shadow-black/[0.05]">
                        <img
                            src="/images/Faris.jpeg"
                            alt="Profile"
                            className="w-full h-auto object-cover rounded-4xl grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
                        />
                    </div>
                    
                    {/* FLOATING CAPTION */}
                    <motion.div 
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -bottom-10 -right-10 glass p-8 rounded-4xl shadow-2xl max-w-[240px] border-black/[0.05]"
                    >
                        <p className="text-sm font-black italic mb-2 text-zinc-950 font-display leading-tight">"Data is the foundation, but intelligence is the architecture."</p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}

export default About;