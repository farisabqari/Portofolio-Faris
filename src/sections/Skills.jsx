import { motion } from "framer-motion";
import { 
    Database, 
    Code2, 
    LineChart, 
    Cpu, 
    Terminal, 
    FileJson, 
    Layout, 
    Server,
    BarChart3,
    Palette,
    Layers,
    Activity
} from "lucide-react";

const skills = [
    { name: "Python", icon: <Code2 size={24} /> },
    { name: "MySQL", icon: <Server size={24} /> },
    { name: "PyTorch", icon: <Cpu size={24} /> },
    { name: "EDA", icon: <LineChart size={24} /> },
    { name: "Tableau", icon: <BarChart3 size={24} /> },
    { name: "Pandas", icon: <FileJson size={24} /> },
    { name: "React", icon: <Layout size={24} /> },
    { name: "Figma", icon: <Palette size={24} /> },
    { name: "Deep Learning", icon: <Layers size={24} /> },
    { name: "AI Stats", icon: <Activity size={24} /> },
];

function Skills() {
    const loopSkills = [...skills, ...skills, ...skills];

    return (
        <section id="skills" className="py-32 bg-transparent overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 mb-20 text-center">
                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-black tracking-tighter text-zinc-950 font-display mb-4"
                >
                    TECHNOLOGICAL STACK
                </motion.h2>
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-zinc-500 font-bold uppercase tracking-[0.3em] text-[10px]"
                >
                    My modern development & analysis toolkit
                </motion.p>
            </div>

            <div className="relative w-full mask-gradient">
                <div className="flex gap-8 animate-scroll py-10">
                    {loopSkills.map((skill, i) => (
                        <div
                            key={i}
                            className="group flex flex-col items-center justify-center glass min-w-[180px] h-[180px] rounded-5xl hover:bg-zinc-950 hover:text-white transition-all duration-700 shadow-2xl shadow-black/[0.02] hover:shadow-black/20 hover:-translate-y-4"
                        >
                            <div className="mb-6 text-zinc-400 group-hover:text-white transition-colors scale-125">
                                {skill.icon}
                            </div>
                            <p className="text-[11px] font-black tracking-[0.2em] uppercase">{skill.name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Skills;