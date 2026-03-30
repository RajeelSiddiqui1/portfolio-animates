"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Mail, 
  ChevronRight, 
  ExternalLink,
  Code2,
  Cpu,
  Database,
  Globe,
  Award,
  Send,
  ArrowRight,
  Terminal,
  Zap,
  ShieldCheck,
  Binary,
  Layers,
  Sparkles
} from "lucide-react";

import { ThreeHero } from "@/components/ThreeHero";
import { ProjectModal } from "@/components/ProjectModal";
import { 
  developerData, 
  skills, 
  experiences, 
  projects, 
  certifications 
} from "@/lib/portfolio-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-portrait');

  return (
    <div className="min-h-screen relative selection:bg-primary/30 selection:text-white overflow-x-hidden">
      <ThreeHero />
      
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 p-6">
        <nav className="max-w-7xl mx-auto flex justify-between items-center glass-card rounded-full px-8 py-3 border-white/5 shadow-2xl">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-headline font-bold tracking-tighter"
          >
            {developerData.name}<span className="text-primary">.dev</span>
          </motion.div>
          <div className="hidden md:flex gap-8 items-center">
            {["Work", "Stack", "Exp", "Contact"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-[10px] font-bold hover:text-primary transition-colors uppercase tracking-[0.2em]"
              >
                {item}
              </a>
            ))}
            <div className="h-4 w-[1px] bg-white/10 mx-2" />
            <div className="flex gap-4">
              <a href={developerData.socials.github} target="_blank" className="hover:text-primary transition-colors"><Github className="w-4 h-4" /></a>
              <a href={developerData.socials.linkedin} target="_blank" className="hover:text-primary transition-colors"><Linkedin className="w-4 h-4" /></a>
            </div>
          </div>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-24 space-y-48">
        {/* Hero Section */}
        <section id="hero" className="min-h-[85vh] flex flex-col md:flex-row items-center justify-between gap-12 relative">
          <div className="w-full md:w-3/5 z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <Badge variant="outline" className="mb-8 border-primary/30 bg-primary/5 text-primary-foreground px-5 py-2 text-[10px] uppercase tracking-[0.4em] font-bold rounded-full">
                <Zap className="w-3 h-3 mr-2 text-primary animate-pulse" /> Senior Full Stack Architect
              </Badge>
              <h1 className="text-6xl md:text-[7.5rem] font-headline font-bold mb-8 leading-[0.9] tracking-tighter">
                Engineering <br />
                <span className="gradient-text">Mastery</span> In <br />
                Real-Time.
              </h1>
              <p className="text-lg md:text-2xl text-muted-foreground mb-12 max-w-2xl leading-relaxed font-light">
                Architecting high-performance <span className="text-white font-medium">distributed systems</span> and <span className="text-white font-medium">immersive interfaces</span>. {developerData.bio}
              </p>
              <div className="flex flex-wrap gap-6">
                <Button size="lg" className="rounded-full px-10 gap-3 h-16 bg-primary text-white hover:bg-primary/90 group shadow-lg shadow-primary/20 text-lg font-bold">
                  View Projects <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" size="lg" className="rounded-full px-10 gap-3 h-16 border-white/10 hover:bg-white/5 text-lg">
                  Let's Talk
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Profile Image with Motion & Glow */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="w-full md:w-2/5 relative flex justify-center items-center"
          >
            <div className="relative w-[320px] h-[400px] md:w-[450px] md:h-[550px] rounded-[3rem] overflow-hidden glass-card p-2 group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20 z-10 group-hover:opacity-0 transition-opacity duration-700" />
              <div className="relative w-full h-full rounded-[2.8rem] overflow-hidden">
                {heroImage && (
                  <Image 
                    src={heroImage.imageUrl} 
                    alt={heroImage.description} 
                    fill 
                    className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
                    data-ai-hint={heroImage.imageHint}
                  />
                )}
              </div>
              
              {/* Floating Stats Ornaments */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 glass-card p-6 rounded-3xl z-20 border-white/10 shadow-xl"
              >
                <div className="text-3xl font-bold text-primary">8+</div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Years Exp</div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 -left-6 glass-card p-6 rounded-3xl z-20 border-white/10 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Available for hire</span>
                </div>
              </motion.div>
            </div>

            {/* Background Glow */}
            <div className="absolute -z-10 w-[120%] h-[120%] bg-primary/10 blur-[120px] rounded-full animate-pulse" />
          </motion.div>
        </section>

        {/* Bento Grid Stats */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <motion.div 
            whileHover={{ y: -10 }}
            className="md:col-span-2 glass-card p-10 rounded-[3rem] flex flex-col justify-between min-h-[300px] border-white/5"
          >
            <div className="flex justify-between items-start">
              <div className="bg-primary/20 p-4 rounded-2xl">
                <Binary className="w-8 h-8 text-primary" />
              </div>
              <Badge variant="secondary" className="bg-primary/10 text-primary border-none font-bold uppercase tracking-widest text-[10px]">Architect</Badge>
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-4 tracking-tight">Full-Cycle Systems Engineer</h3>
              <p className="text-muted-foreground text-lg leading-relaxed font-light">
                I specialize in building fault-tolerant backend infrastructures and high-fidelity, interactive frontends that scale seamlessly.
              </p>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -10 }}
            className="glass-card p-10 rounded-[3rem] flex flex-col justify-center items-center text-center gap-4 border-white/5"
          >
            <div className="text-6xl font-bold gradient-text">40+</div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-bold">Products Shipped</div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -10 }}
            className="glass-card p-10 rounded-[3rem] flex flex-col justify-center items-center text-center gap-4 border-white/5"
          >
            <div className="text-6xl font-bold gradient-text">99%</div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-bold">Client Satisfaction</div>
          </motion.div>
        </section>

        {/* Technical Arsenal */}
        <section id="stack">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-5xl font-headline font-bold mb-6 flex items-center gap-6 tracking-tighter">
                <Layers className="text-primary w-12 h-12" /> Technical Arsenal
              </h2>
              <p className="text-xl text-muted-foreground font-light">My curated stack for building modern, scalable web applications.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Frontend Engineering", icon: <Code2 className="text-primary" />, items: skills.frontend, color: "primary" },
              { title: "Backend & Infra", icon: <Database className="text-accent" />, items: skills.backend, color: "accent" },
              { title: "DevOps & Cloud", icon: <ShieldCheck className="text-primary" />, items: skills.devops, color: "primary" }
            ].map((category, idx) => (
              <Card key={idx} className="glass-card border-none rounded-[3rem] p-6 hover:bg-white/5 transition-all duration-500">
                <CardContent className="pt-8">
                  <div className={`bg-${category.color}/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-8`}>
                    {category.icon}
                  </div>
                  <h4 className="text-2xl font-bold mb-6 tracking-tight">{category.title}</h4>
                  <div className="flex flex-wrap gap-3">
                    {category.items.map(s => (
                      <Badge key={s.name} variant="outline" className="border-white/5 bg-white/5 px-4 py-2 text-sm font-light hover:bg-primary/20 hover:border-primary/50 transition-colors cursor-default">
                        {s.name}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Experience Timeline */}
        <section id="exp">
          <h2 className="text-5xl font-headline font-bold mb-20 text-center tracking-tighter">Professional <span className="text-primary">Trajectory</span></h2>
          <div className="space-y-6 max-w-5xl mx-auto">
            {experiences.map((exp, idx) => (
              <motion.div 
                key={exp.company}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="glass-card p-10 rounded-[3rem] flex flex-col md:flex-row gap-10 items-center border-white/5 group"
              >
                <div className="w-20 h-20 relative flex-shrink-0 grayscale group-hover:grayscale-0 transition-all duration-700">
                  <Image src={exp.logo} alt={exp.company} fill className="object-contain" />
                </div>
                <div className="flex-grow">
                  <div className="flex flex-col md:flex-row justify-between mb-6 gap-2">
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight">{exp.role}</h3>
                      <p className="text-primary text-sm font-bold uppercase tracking-widest">{exp.company}</p>
                    </div>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-[0.3em] font-bold bg-white/5 px-4 py-2 rounded-full h-fit self-start">{exp.period}</span>
                  </div>
                  <ul className="space-y-3">
                    {exp.contributions.map((c, i) => (
                      <li key={i} className="text-lg text-muted-foreground flex gap-3 font-light leading-relaxed">
                        <ChevronRight className="w-5 h-5 text-primary flex-shrink-0 mt-1" /> {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Selected Projects */}
        <section id="work">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-5xl font-headline font-bold mb-4 tracking-tighter">Case Studies</h2>
              <p className="text-xl text-muted-foreground font-light">High-impact engineering solutions with measurable results.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <motion.div 
                key={project.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer rounded-[4rem] overflow-hidden glass-card h-[600px] relative border-white/5"
              >
                <Image 
                  src={project.image} 
                  alt={project.title} 
                  fill 
                  className="object-cover opacity-50 group-hover:scale-105 transition-transform duration-1000 group-hover:opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent p-12 flex flex-col justify-end">
                  <Badge className="w-fit mb-6 bg-primary/20 text-primary border-none px-4 py-1.5 font-bold uppercase tracking-widest text-[10px]">Architectural Analysis</Badge>
                  <h3 className="text-5xl font-headline font-bold mb-6 tracking-tighter">{project.title}</h3>
                  <p className="text-xl text-muted-foreground mb-10 line-clamp-2 font-light">{project.description}</p>
                  <div className="flex gap-4">
                    <Button variant="outline" className="rounded-full px-8 py-6 text-lg border-white/10 group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all duration-500">
                      Explore Architecture
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact CTA */}
        <section id="contact">
          <motion.div 
            whileHover={{ scale: 0.99 }}
            className="glass-card p-12 md:p-32 rounded-[5rem] text-center relative overflow-hidden border-white/10 shadow-3xl group"
          >
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-50 group-hover:opacity-100 transition-opacity duration-1000" />
            <div className="relative z-10">
              <Badge variant="outline" className="mb-12 border-primary/30 bg-primary/5 text-primary-foreground px-6 py-2 text-[10px] uppercase tracking-[0.5em] font-bold rounded-full">
                Available for Partnerships
              </Badge>
              <h2 className="text-6xl md:text-[8rem] font-headline font-bold mb-12 tracking-tighter leading-tight">
                Let's Build the <br /> <span className="gradient-text">Unimaginable</span>.
              </h2>
              <p className="text-xl md:text-2xl text-muted-foreground mb-16 max-w-2xl mx-auto font-light leading-relaxed">
                Strategic architecture consulting, technical leadership, and innovative product development.
              </p>
              <div className="flex flex-wrap justify-center gap-8">
                <Button size="lg" className="rounded-full px-16 h-20 bg-white text-black hover:bg-white/90 text-2xl font-bold shadow-2xl">
                  Contact Me
                </Button>
                <div className="flex items-center gap-8 text-muted-foreground">
                  <a href={developerData.socials.github} target="_blank" className="hover:text-white transition-all hover:scale-125"><Github className="w-8 h-8" /></a>
                  <a href={developerData.socials.linkedin} target="_blank" className="hover:text-white transition-all hover:scale-125"><Linkedin className="w-8 h-8" /></a>
                  <a href={developerData.socials.twitter} target="_blank" className="hover:text-white transition-all hover:scale-125"><Twitter className="w-8 h-8" /></a>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="py-20 px-10 border-t border-white/5 bg-black/20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-center md:text-left">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.4em] mb-2">© {new Date().getFullYear()} {developerData.name} — Senior Architect</p>
            <p className="text-[10px] text-muted-foreground/50 uppercase tracking-[0.2em]">Crafted with Next.js, Framer Motion & Three.js</p>
          </div>
          <div className="flex gap-10 text-[10px] uppercase tracking-[0.3em] font-bold text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Stack Overflow</a>
            <a href="#" className="hover:text-primary transition-colors">GitHub</a>
            <a href="#" className="hover:text-primary transition-colors">Medium</a>
          </div>
        </div>
      </footer>

      <ProjectModal 
        project={selectedProject} 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </div>
  );
}
