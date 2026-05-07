import { motion } from "framer-motion";
import { Mail, Send, MessageSquare, Instagram, Phone } from "lucide-react";

function Contact() {
    return (
        <section id="contact" className="py-40 px-6 bg-transparent">
            <div className="max-w-5xl mx-auto">
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="glass rounded-5xl p-12 md:p-24 text-center relative overflow-hidden shadow-2xl shadow-black/[0.03]"
                >
                    <div className="relative z-10">
                        <div className="w-24 h-24 bg-zinc-950 rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 shadow-2xl">
                            <MessageSquare className="text-white" size={40} />
                        </div>
                        
                        <h2 className="text-4xl md:text-7xl font-black mb-8 tracking-tighter text-zinc-950 font-display uppercase">
                            LET'S BUILD THE <br />
                            <span className="text-zinc-300 italic font-serif lowercase">future.</span>
                        </h2>
                        
                        <p className="text-zinc-500 text-lg md:text-xl font-medium mb-16 max-w-2xl mx-auto leading-relaxed">
                            Currently open to high-impact collaborations and full-time opportunities. Let's discuss how we can leverage your data.
                        </p>
                        
                        <div className="flex flex-wrap gap-6 justify-center">
                            <a 
                                href="mailto:farisabqarii@gmail.com" 
                                className="flex items-center justify-center gap-4 bg-zinc-950 text-white px-10 py-5 rounded-full font-black text-sm uppercase tracking-widest hover:scale-105 transition-all shadow-2xl shadow-black/20"
                            >
                                <Mail size={20} />
                                Start a Conversation
                            </a>
                            <div className="flex gap-4">
                                <a 
                                    href="https://wa.me/6282299848424" 
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center w-16 h-16 bg-white border border-black/[0.05] text-zinc-950 rounded-full hover:bg-zinc-50 transition-all shadow-xl"
                                >
                                    <Phone size={24} />
                                </a>
                                <a 
                                    href="https://www.instagram.com/aiifariz?igsh=b2UzMHgwY2l1ZmZp&utm_source=qr" 
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center w-16 h-16 bg-white border border-black/[0.05] text-zinc-950 rounded-full hover:bg-zinc-50 transition-all shadow-xl"
                                >
                                    <Instagram size={24} />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* DECORATIVE ELEMENTS */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-right from-transparent via-zinc-950/10 to-transparent" />
                </motion.div>
            </div>
        </section>
    );
}

export default Contact;