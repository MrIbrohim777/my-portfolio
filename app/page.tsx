"use client";

import { motion } from "framer-motion";
import { 
  Rocket, Sun, Recycle, Aperture, Wind, Globe, 
  Code, Cpu, Layers, Activity, BookOpen, Award, 
  Users, Download, ArrowRight, Mail 
} from "lucide-react";
import Link from "next/link";

const FADE_DOWN = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const STAGGER = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function Portfolio() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Engineering Blueprint / Grid Effect */}
      <div className="fixed inset-0 z-[-1] bg-[#050505] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(30,58,138,0.15),rgba(255,255,255,0))]"></div>
      <div className="fixed inset-0 z-[-1] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 brightness-100 contrast-150"></div>
      <div className="fixed inset-0 z-[-2] h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      {/* Navigation - Glassmorphism */}
      <motion.nav 
        initial="hidden" animate="visible" variants={FADE_DOWN}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4"
      >
        <div className="flex items-center gap-6 px-6 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl">
          {["Home", "Projects", "Skills", "Academics"].map((item) => (
            <Link key={item} href={`#${item.toLowerCase()}`} className="text-xs font-medium text-gray-400 hover:text-white transition-colors">
              {item}
            </Link>
          ))}
        </div>
      </motion.nav>

      <main className="max-w-6xl mx-auto px-6 pt-32 pb-24 space-y-32">
        
        {/* HERO SECTION */}
        <section id="home" className="relative pt-20 pb-10 flex flex-col items-center text-center">
          <motion.div initial="hidden" animate="visible" variants={STAGGER} className="space-y-6 max-w-4xl">
            <motion.div variants={FADE_UP} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Physics Olympiadist & IB Student
            </motion.div>
            
            <motion.h1 variants={FADE_UP} className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight">
              Engineering the Future, <br className="hidden md:block"/> One System at a Time.
            </motion.h1>
            
            <motion.p variants={FADE_UP} className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Aspiring Mechanical Engineer & Physics Enthusiast. Designing aerospace models, sustainable energy trackers, and robotic systems to solve real-world problems.
            </motion.p>
            
            <motion.div variants={FADE_UP} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
              <Link href="#projects" className="group flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition-all">
                View Projects <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="#" className="group flex items-center gap-2 bg-white/5 border border-white/10 text-white px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition-all">
                Download CV <Download className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </section>

        {/* PROJECTS GALLERY */}
        <section id="projects" className="space-y-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP}>
            <h2 className="text-3xl font-bold text-white mb-2">The Maker Showcase</h2>
            <p className="text-gray-400">Technical documentation of engineered systems and prototypes.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((project, idx) => (
              <motion.div 
                key={idx}
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP}
                className="group relative flex flex-col bg-[#0A0A0A] border border-white/10 rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all duration-500 hover:-translate-y-1 shadow-lg hover:shadow-blue-500/10"
              >
                <div className="relative w-full aspect-video bg-gradient-to-br from-[#111] to-[#050505] border-b border-white/5 flex items-center justify-center overflow-hidden">
                  <project.icon className="w-16 h-16 text-gray-700 group-hover:text-blue-500/50 transition-colors duration-500" />
                  <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/10 transition-colors duration-500"></div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-semibold text-gray-100 group-hover:text-blue-400 transition-colors">{project.title}</h3>
                  <p className="text-gray-400 text-sm mt-2 flex-grow">{project.desc}</p>
                  
                  <div className="flex flex-wrap gap-2 mt-6">
                    {project.tech.map((t, i) => (
                      <span key={i} className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-white/5 border border-white/10 rounded text-gray-400">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="space-y-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP}>
            <h2 className="text-3xl font-bold text-white mb-2 text-center md:text-left">Technical Proficiency</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {SKILLS.map((category, idx) => (
              <motion.div 
                key={idx}
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP}
                className="p-6 rounded-2xl bg-[#0A0A0A] border border-white/10 relative overflow-hidden group"
              >
                <div className="relative z-10">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <category.icon className="w-5 h-5 text-blue-500" /> {category.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((item, i) => (
                      <span key={i} className="px-3 py-1 text-xs bg-white/5 border border-white/10 rounded-full text-gray-300">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ACADEMICS */}
        <section id="academics" className="space-y-12 pb-20">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP}>
            <h2 className="text-3xl font-bold text-white mb-2">Academics & Leadership</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP} className="col-span-1 md:col-span-2 p-8 rounded-3xl bg-gradient-to-br from-[#111] to-[#0A0A0A] border border-white/10 relative overflow-hidden group">
              <h3 className="text-2xl font-bold text-white mb-2">IB Diploma Program</h3>
              <p className="text-gray-400 mb-6 max-w-lg">Advanced focus on physics, mathematics, and independent research.</p>
              <div className="flex items-center gap-4">
                <div className="px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                  <span className="block text-[10px] text-blue-400 font-bold uppercase mb-1">GPA</span>
                  <span className="text-2xl font-bold text-white">3.6 / 4.0</span>
                </div>
                <div className="px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-lg">
                  <span className="block text-[10px] text-purple-400 font-bold uppercase mb-1">Title</span>
                  <span className="text-lg font-bold text-white flex items-center gap-2">Physics Olympiadist</span>
                </div>
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP} className="p-8 rounded-3xl bg-[#0A0A0A] border border-white/10 flex flex-col justify-center items-center text-center">
              <Users className="w-8 h-8 text-blue-400 mb-4" />
              <h3 className="text-xl font-bold text-white">EduCore School Club</h3>
              <p className="text-blue-400 text-xs font-bold mb-2">Founder & President</p>
              <p className="text-gray-400 text-sm">Peer mentoring and STEM advocacy club.</p>
            </motion.div>
          </div>
        </section>
      </main>

     <footer className="border-t border-white/10 bg-[#050505] pt-12 pb-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">Ibrohimhalilulloh Shavkatbekov</h2>
            <p className="text-gray-500 text-sm mt-1">Building the future, systematically.</p>
          </div>
          
          <div className="flex gap-4">
            {SOCIAL_LINKS.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-blue-500/20 hover:border-blue-500/50 transition-all shadow-lg"
                title={link.name}
              >
                {typeof link.icon === 'function' ? <link.icon /> : <link.icon className="w-4 h-4" />}
              </a>
            ))}
          </div>
        </div>
        <p className="text-center text-gray-600 text-[10px] mt-12 uppercase tracking-[0.2em]">
          © {new Date().getFullYear()} Designed for Engineering Excellence
        </p>
      </footer>
    </div>
  );
}

const PROJECTS = [
  { title: "Aerospace Fleet", desc: "Designed RC Plane, Water Rocket, and Atmospheric Probe systems.", tech: ["CAD", "Aerodynamics"], icon: Rocket },
  { title: "Solar Tracker", desc: "Automated solar tracking system maximizing energy capture efficiency.", tech: ["Arduino", "Sensors"], icon: Sun },
  { title: "Recycling System", desc: "Mechanical system turning waste paper into reusable material.", tech: ["Sustainability"], icon: Recycle },
  { title: "Hologram Device", desc: "Built optical engineering apparatus for 3D holographic projections.", tech: ["Optics", "Physics"], icon: Aperture },
  { title: "Air Filter", desc: "Custom air filtration unit based on fluid dynamics principles.", tech: ["Fluid Dynamics"], icon: Wind },
  { title: "NASA Space Apps", desc: "Collaborated on data-driven software for space exploration challenges.", tech: ["Research", "Data"], icon: Globe }
];

const SKILLS = [
  { title: "Programming", icon: Code, items: ["Java", "JavaScript", "SQL", "Python"] },
  { title: "Engineering", icon: Cpu, items: ["CAD Design", "Arduino", "Lab Tools", "Soldering"] },
  { title: "Software", icon: Layers, items: ["MS Office", "Fusion 360", "LoggerPro"] },
  { title: "Core", icon: Activity, items: ["Research", "Analysis", "Management"] }
];

const SOCIAL_LINKS = [
  { 
    name: "GitHub", 
    href: "https://github.com/MrIbrohim777", 
    icon: () => (
      <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" xmlns="http://www.w3.org/2000/svg">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
        <path d="M9 18c-4.51 2-5-2-7-2"></path>
      </svg>
    )
  },
  { 
    name: "LinkedIn", 
    href: "https://www.linkedin.com/in/ibrohim-shavkatbekov-385446401/", 
    icon: () => (
      <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
        <rect width="4" height="12" x="2" y="9"></rect>
        <circle cx="4" cy="4" r="2"></circle>
      </svg>
    )
  },
  { 
    name: "Email", 
    href: "mailto:sh.ibrohim1202@gmail.com", 
    icon: Mail // Mail still works fine from the library
  },
];