// app/page.tsx
'use client';

import React from 'react';
import dynamic from 'next/dynamic';

// 3D Background - still running the neon WebGL madness!
const NextLevelScene = dynamic(() => import('@/app/components/NextLevelScene'), { 
  ssr: false, 
});

const projects = [
  {
    icon: "✈️",
    title: "AirNaija Mobile Experience",
    pitch: "A Next-Generation Airline Authentication Flow",
    overview: "A deeply interactive mobile application focused on re-engineering the core login and user onboarding journey for a premium airline experience.",
    role: "Lead Mobile Developer (Designed custom animations and theme constants)",
    tech: ["React Native", "Fluid Animations", "Theme Engine", "Mobile UX"],
    challenge: "The legacy application suffered from jarring transitions and a rigid, uninspiring login sequence that caused user drop-offs.",
    solution: "I implemented a dynamic theme engine and fluid custom animations to create a completely seamless, engaging mobile journey from the first tap, establishing a 100% native and premium feel.",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    icon: "🏦",
    title: "Core Banking API",
    pitch: "Enterprise-Grade Financial Microservices",
    overview: "A highly secure, scalable backend system designed to handle complex financial transactions and rigorous data routing.",
    role: "Backend Systems Architect",
    tech: ["Java", "Spring Boot", "Microservices", "RESTful Architecture"],
    challenge: "Ensuring absolute data integrity, rapid transaction processing, and system reliability across multiple banking nodes.",
    solution: "Architected a robust Spring Boot microservices infrastructure, utilizing distinct controllers, services, and repositories to separate concerns and guarantee zero-downtime fault tolerance.",
    gradient: "from-emerald-400 to-teal-600",
  },
  {
    icon: "🛍️",
    title: "J28 Unique Boutique",
    pitch: "Interactive Digital Storefront & Brand Identity",
    overview: "A comprehensive digital brand identity and highly responsive e-commerce layout built from the ground up for a modern apparel business.",
    role: "Fullstack Creator & UI/UX Designer",
    tech: ["Next.js", "Tailwind CSS", "UI/UX", "Brand Identity"],
    challenge: "Merging high-end aesthetic layout requirements—specifically blurred glassmorphic frames and complex product categories—with blazing-fast routing.",
    solution: "Conceptualized and built the entire storefront using Next.js for instant page loads, while leveraging Tailwind CSS to craft precision glassmorphic UI components and promotional graphics.",
    gradient: "from-fuchsia-500 to-purple-600",
  },
  {
    icon: "⏳",
    title: "Interactive Story Timeline",
    pitch: "A Cinematic Relationship Documentation Engine",
    overview: "A deeply personal, highly visual storytelling web experience designed to document a timeline with beautiful, cinematic flair.",
    role: "Frontend Innovator",
    tech: ["Next.js", "Glassmorphism", "Advanced Routing", "State Animation"],
    challenge: "Creating an engaging way to scroll through personal milestones without relying on a static, boring vertical list.",
    solution: "Engineered complex screen transitions, interactive milestones, and state-driven layouts using Next.js to create a fluid, animated narrative experience.",
    gradient: "from-orange-500 to-red-600",
  }
];

export default function Portfolio() {
  return (
    <main className="relative min-h-screen bg-slate-950 overflow-x-hidden font-sans text-slate-200 selection:bg-cyan-500/30">
      
      {/* 3D Interactive Background Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <NextLevelScene />
      </div>

      {/* Main Content Layer */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 py-24 md:py-32 space-y-32">
        
        {/* --- HEADER --- */}
        <header className="flex flex-col items-center md:items-start space-y-6 animate-float">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 backdrop-blur-md shadow-[0_0_20px_rgba(34,211,238,0.15)]">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            <span className="text-cyan-400 text-sm font-mono tracking-widest uppercase">System Online</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-400 text-center md:text-left">
            Babatunde Michael
          </h1>
          <h2 className="text-2xl md:text-3xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
            Fullstack Mobile Developer
          </h2>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 text-slate-400 font-mono text-sm">
            <span className="px-3 py-1 rounded-md bg-white/5 border border-white/10">📍 Lekki, Lagos, Nigeria</span>
            <a href="#" className="px-3 py-1 rounded-md bg-white/5 border border-white/10 hover:text-cyan-400 transition-colors">✉️ email@example.com</a>
            <a href="#" className="px-3 py-1 rounded-md bg-white/5 border border-white/10 hover:text-cyan-400 transition-colors">🔗 LinkedIn</a>
            <a href="#" className="px-3 py-1 rounded-md bg-white/5 border border-white/10 hover:text-cyan-400 transition-colors">💻 GitHub</a>
          </div>
        </header>

        {/* --- 🚀 ABOUT ME --- */}
        <section className="p-8 md:p-12 rounded-[2rem] bg-slate-900/40 backdrop-blur-xl border border-white/10 shadow-2xl">
          <h3 className="text-3xl font-bold text-white mb-6 flex items-center gap-4">
            <span>🚀</span> About Me
          </h3>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            I am a passionate Fullstack Mobile and Web Developer with extensive experience building clean, performant, and user-centric applications. I specialize in turning complex problems into elegant, scalable code, with a strong focus on architecture, glassmorphic UI design, and incredibly smooth user experiences. Whether I'm building React Native frontends or robust Java Spring Boot microservices, I build digital experiences that feel alive.
          </p>
        </section>

        {/* --- 🛠️ TECHNICAL SKILLS --- */}
        <section className="space-y-8">
          <h3 className="text-3xl font-bold text-white flex items-center gap-4">
            <span>🛠️</span> Technical Skills
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-slate-900/40 backdrop-blur-lg border border-white/10">
              <h4 className="text-cyan-400 font-mono text-sm uppercase tracking-widest mb-4">Languages</h4>
              <p className="text-slate-300 font-medium">Java, JavaScript, TypeScript</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-900/40 backdrop-blur-lg border border-white/10">
              <h4 className="text-cyan-400 font-mono text-sm uppercase tracking-widest mb-4">Frameworks & UI</h4>
              <p className="text-slate-300 font-medium">React Native, Next.js, Tailwind CSS (v4), Spring Boot</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-900/40 backdrop-blur-lg border border-white/10">
              <h4 className="text-cyan-400 font-mono text-sm uppercase tracking-widest mb-4">Architecture & Design</h4>
              <p className="text-slate-300 font-medium">Microservices, RESTful APIs, Glassmorphism, UI/UX Architecture</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-900/40 backdrop-blur-lg border border-white/10">
              <h4 className="text-cyan-400 font-mono text-sm uppercase tracking-widest mb-4">Tools & Libraries</h4>
              <p className="text-slate-300 font-medium">Three.js, React Three Fiber, Framer Motion, Git</p>
            </div>
          </div>
        </section>

        {/* --- 📱 FEATURED PROJECTS --- */}
        <section className="space-y-12">
          <h3 className="text-3xl font-bold text-white flex items-center gap-4">
            <span>📱</span> Featured Projects
          </h3>
          
          <div className="space-y-12">
            {projects.map((project, idx) => (
              <div key={idx} className="group relative rounded-[2rem] p-[1px] overflow-hidden transition-all duration-500 hover:-translate-y-1">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20 group-hover:opacity-100 transition-opacity duration-700 rounded-[2rem]`}></div>
                
                <div className="relative bg-slate-950/80 backdrop-blur-2xl rounded-[2rem] p-8 md:p-10 border border-white/10">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
                    <h4 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
                      <span>{project.icon}</span> {project.title}
                    </h4>
                    <div className="flex gap-3 font-mono text-xs">
                      <a href="#" className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">App Store</a>
                      <a href="#" className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">GitHub</a>
                    </div>
                  </div>
                  
                  <p className="text-cyan-400 font-medium mb-6">{project.pitch}</p>
                  
                  <div className="space-y-4 text-slate-300 mb-8">
                    <p><strong className="text-white">Overview:</strong> {project.overview}</p>
                    <p><strong className="text-white">My Role:</strong> {project.role}</p>
                    <p><strong className="text-white">The Technical Challenge:</strong> {project.challenge}</p>
                    <p><strong className="text-white">The Solution:</strong> {project.solution}</p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="px-3 py-1 text-xs font-semibold bg-slate-800/80 border border-slate-700/80 rounded-lg text-slate-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- 💼 WORK EXPERIENCE --- */}
        <section className="space-y-8">
          <h3 className="text-3xl font-bold text-white flex items-center gap-4 mb-8">
            <span>💼</span> Work Experience
          </h3>
          
          <div className="relative border-l border-white/10 pl-8 ml-4 space-y-12">
            
            {/* Experience Node 1 */}
            <div className="relative">
              <span className="absolute -left-[2.6rem] top-1.5 w-4 h-4 rounded-full bg-cyan-500 border-4 border-slate-950 shadow-[0_0_10px_rgba(6,182,212,0.8)]"></span>
              <h4 className="text-xl font-bold text-white">Fullstack Mobile Architect</h4>
              <p className="text-cyan-400 font-mono text-sm mb-4">Company Name | Jun 2026 – Present</p>
              <ul className="list-disc list-outside ml-4 space-y-2 text-slate-300">
                <li>Spearheaded the redesign of the AirNaija mobile login experience using React Native and custom animations.</li>
                <li>Conceptualized and deployed the J28 Unique Boutique digital storefront utilizing Next.js and high-performance Tailwind CSS v4 variables.</li>
                <li>Engineered fluid, state-driven frontends emphasizing glassmorphic aesthetics and modern spatial UI principles.</li>
              </ul>
            </div>

            {/* Experience Node 2 */}
            <div className="relative">
              <span className="absolute -left-[2.6rem] top-1.5 w-4 h-4 rounded-full bg-emerald-500 border-4 border-slate-950 shadow-[0_0_10px_rgba(16,185,129,0.8)]"></span>
              <h4 className="text-xl font-bold text-white">Backend Systems Engineer</h4>
              <p className="text-emerald-400 font-mono text-sm mb-4">Company Name | Sep 2025 – May 2026</p>
              <ul className="list-disc list-outside ml-4 space-y-2 text-slate-300">
                <li>Architected production-ready core banking microservices using Java and Spring Boot.</li>
                <li>Designed strict controller, service, and repository layers to maintain code complexity and accelerate feature delivery.</li>
                <li>Improved API response times and backend security for complex financial data routing.</li>
              </ul>
            </div>

          </div>
        </section>

      </div>
    </main>
  );
}