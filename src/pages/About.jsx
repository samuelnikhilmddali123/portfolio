import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code, Database, Globe, Cpu, Award } from 'lucide-react';

const Intro = () => {
    return (
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
            <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary/80 to-primary z-10" />

            <div className="max-w-5xl mx-auto px-6 relative z-20 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-4xl md:text-6xl font-bold text-white mb-8"
                >
                    I’m <span className="text-accent">Maddali Nikhil</span>.
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-3xl mx-auto font-light"
                >
                    Developer at <span className="text-white font-semibold">Stackvil Technologies Pvt Ltd</span>.
                    I design and build <span className="text-accent">scalable web, mobile, and enterprise solutions</span> for real-world businesses.
                </motion.p>
            </div>
        </section>
    );
};



const Skills = () => {
    const skills = [
        { name: "Web Development", level: 95, icon: <Globe size={18} /> },
        { name: "Mobile App Dev", level: 85, icon: <Cpu size={18} /> },
        { name: "SaaS Architecture", level: 90, icon: <Database size={18} /> },
        { name: "UI/UX Design", level: 88, icon: <Code size={18} /> },
    ];

    return (
        <section className="py-24">
            <div className="max-w-5xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-white mb-4">Technical Expertise</h2>
                    <p className="text-gray-400">Mastery across the full spectrum of digital product development.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    <div className="space-y-8">
                        {skills.map((skill, idx) => (
                            <div key={idx} className="relative">
                                <div className="flex justify-between text-white font-medium mb-2">
                                    <span className="flex items-center gap-2 text-accent">{skill.icon} {skill.name}</span>
                                    <span>{skill.level}%</span>
                                </div>
                                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${skill.level}%` }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                        className="h-full bg-accent shadow-[0_0_10px_#2563eb]"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="relative min-h-[300px]">
                        {/* Placeholder for a skills cloud or visual */}
                        <div className="absolute inset-0 flex flex-wrap content-center justify-center gap-3 opacity-60">
                            {['React', 'Next.js', 'Node.js', 'Three.js', 'TypeScript', 'Tailwind', 'PostgreSQL', 'Docker', 'AWS', 'Figma', 'GSAP', 'Framer Motion'].map(tag => (
                                <motion.span
                                    key={tag}
                                    whileHover={{ scale: 1.1, color: '#fff' }}
                                    className="px-4 py-2 border border-white/10 rounded-full text-gray-400 text-sm cursor-default hover:border-accent hover:bg-accent/10 transition-all"
                                >
                                    {tag}
                                </motion.span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Philosophy = () => (
    <section className="py-24 bg-gradient-to-b from-secondary/50 to-primary text-center">
        <div className="max-w-3xl mx-auto px-6">
            <Award className="mx-auto text-accent mb-6" size={48} />
            <h2 className="text-4xl font-bold text-white mb-8">Philosophy & Vision</h2>
            <p className="text-xl text-gray-300 leading-relaxed font-light">
                "I believe that technology should be invisible. It should work so smoothly that the user focuses only on the value it provides. My goal is to build digital ecosystems that are not just functional, but inspiring."
            </p>
        </div>
    </section>
);

const About = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen pt-20"
        >
            <Intro />
            <Skills />
            <Philosophy />
        </motion.div>
    );
};

export default About;
