"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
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
  Sparkles,
  Trophy,
  CheckCircle2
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
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-portrait');

  return (
    <div className="min-h-screen relative selection:bg-primary/30 selection:text-white overflow-x-hidden">
      <ThreeHero />
      
      {/* Premium Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 p-6">
        <nav className="max-w-7xl mx-auto flex justify-between items-center glass-card rounded-full px-8 py-3 border-white/5 shadow-2xl overflow-hidden relative">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-headline font-bold tracking-tighter z-10"
          >
            {developerData.name}<span className="text-primary">.dev</span>
          </motion.div>
          <div className="hidden md:flex gap-8 items-center z-10">
            {["Work", "Stack", "Exp", "Certs", "Contact"].map((item) => (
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
              <a href={developerData.socials.github} target="_blank" className="hover:text-primary transition-all hover:scale-110"><Github className="w-4 h-4" /></a>
              <a href={developerData.socials.linkedin} target="_blank" className="hover:text-primary transition-all hover:scale-110"><Linkedin className="w-4 h-4" /></a>
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_5s_infinite]" />
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-24 space-y-64">
        {/* Hero Section */}
        <section id="hero" className="min-h-[90vh] flex flex-col md:flex-row items-center justify-between gap-12 relative">
          <motion.div 
            style={{ opacity, scale }}
            className="w-full md:w-3/5 z-10"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <Badge variant="outline" className="mb-8 border-primary/30 bg-primary/5 text-primary-foreground px-5 py-2 text-[10px] uppercase tracking-[0.4em] font-bold rounded-full overflow-hidden">
                <motion.span 
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="flex items-center"
                >
                  <Zap className="w-3 h-3 mr-2 text-primary" /> Senior Full Stack Architect
                </motion.span>
              </Badge>
              <h1 className="text-6xl md:text-[8rem] font-headline font-bold mb-8 leading-[0.85] tracking-tighter">
                Engineering <br />
                <span className="gradient-text">Mastery</span> <br />
                <span className="flex items-center gap-4">
                  In Real-Time. <motion.span animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}><Sparkles className="w-16 h-16 text-primary/50" /></motion.span>
                </span>
              </h1>
              <p className="text-lg md:text-2xl text-muted-foreground mb-12 max-w-2xl leading-relaxed font-light">
                Architecting high-performance <span className="text-white font-medium">distributed systems</span> and <span className="text-white font-medium">immersive interfaces</span>. {developerData.bio}
              </p>
              <div className="flex flex-wrap gap-6">
                <Button size="lg" className="rounded-full px-10 gap-3 h-16 bg-primary text-white hover:bg-primary/90 group shadow-lg shadow-primary/20 text-lg font-bold">
                  Explore Systems <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" size="lg" className="rounded-full px-10 gap-3 h-16 border-white/10 hover:bg-white/5 text-lg">
                  Architecture Inquiry
                </Button>
              </div>
            </motion.div>
          </motion.div>

          {/* Profile Image with Advanced Animations */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="w-full md:w-2/5 relative flex justify-center items-center"
          >
            <div className="relative w-[320px] h-[400px] md:w-[480px] md:h-[600px] rounded-[4rem] overflow-hidden glass-card p-2 group transition-all duration-700 hover:shadow-[0_0_80px_-20px_rgba(136,92,246,0.3)]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-accent/30 z-10 group-hover:opacity-0 transition-opacity duration-1000" />
              <div className="relative w-full h-full rounded-[3.8rem] overflow-hidden">
                {heroImage && (
                  <Image 
                    src={heroImage.imageUrl} 
                    alt={heroImage.description} 
                    fill 
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
                    data-ai-hint={heroImage.imageHint}
                  />
                )}
              </div>
              
              {/* Floating Status Cards */}
              <motion.div 
                animate={{ y: [0, -20, 0], rotate: [0, 2, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 glass-card p-6 rounded-3xl z-20 border-white/10 shadow-2xl backdrop-blur-2xl"
              >
                <div className="text-3xl font-bold text-primary">8+</div>
                <div className="text-[9px] uppercase tracking-widest text-muted-foreground font-bold">Years of Innovation</div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 20, 0], rotate: [0, -2, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-10 -left-6 glass-card p-6 rounded-3xl z-20 border-white/10 shadow-2xl backdrop-blur-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)] animate-pulse" />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Live: Consulting Available</span>
                </div>
              </motion.div>
            </div>

            {/* Background Glow */}
            <div className="absolute -z-10 w-[140%] h-[140%] bg-primary/10 blur-[150px] rounded-full animate-pulse" />
          </motion.div>
        </section>

        {/* Technical Arsenal - Bento Grid */}
        <section id="stack">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-6xl font-headline font-bold mb-6 tracking-tighter flex items-center gap-6">
              <Layers className="text-primary w-14 h-14" /> Tech Stack
            </h2>
            <p className="text-2xl text-muted-foreground font-light max-w-2xl">Expertise in building resilient systems using cutting-edge technologies.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Frontend Architecture", icon: <Code2 className="text-primary" />, items: skills.frontend, desc: "Building high-fidelity reactive interfaces." },
              { title: "Backend Systems", icon: <Database className="text-accent" />, items: skills.backend, desc: "Designing fault-tolerant microservices." },
              { title: "Database & Cloud", icon: <ShieldCheck className="text-primary" />, items: skills.database, desc: "Managing global-scale data infrastructure." }
            ].map((category, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="glass-card border-none rounded-[3.5rem] p-8 h-full hover:bg-white/5 transition-all duration-700 group">
                  <CardContent className="pt-8">
                    <div className="bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center mb-10 group-hover:scale-110 transition-transform duration-500">
                      {category.icon}
                    </div>
                    <h4 className="text-2xl font-bold mb-4 tracking-tight">{category.title}</h4>
                    <p className="text-sm text-muted-foreground mb-8 font-light">{category.desc}</p>
                    <div className="flex flex-wrap gap-3">
                      {category.items.map(s => (
                        <Badge key={s.name} variant="outline" className="border-white/5 bg-white/5 px-4 py-2 text-xs font-light hover:bg-primary/20 hover:border-primary/50 transition-colors cursor-default rounded-xl">
                          {s.name}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Projects / Case Studies */}
        <section id="work">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8"
          >
            <div className="max-w-2xl">
              <h2 className="text-6xl font-headline font-bold mb-6 tracking-tighter">Selected Work</h2>
              <p className="text-2xl text-muted-foreground font-light">Engineered solutions for complex business problems.</p>
            </div>
            <Button variant="link" className="text-primary text-xl font-bold gap-3 group">
              View Archive <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {projects.map((project, idx) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer rounded-[4.5rem] overflow-hidden glass-card h-[650px] relative border-white/5 shadow-2xl"
              >
                <Image 
                  src={project.image} 
                  alt={project.title} 
                  fill 
                  className="object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000 group-hover:opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-12 flex flex-col justify-end">
                  <Badge className="w-fit mb-6 bg-primary/20 text-primary border-none px-5 py-2 font-bold uppercase tracking-widest text-[9px] rounded-full">Case Study #{idx + 1}</Badge>
                  <h3 className="text-5xl font-headline font-bold mb-6 tracking-tighter">{project.title}</h3>
                  <p className="text-xl text-muted-foreground mb-10 line-clamp-2 font-light max-w-lg leading-relaxed">{project.description}</p>
                  <div className="flex gap-4">
                    <Button variant="outline" className="rounded-full px-10 py-7 text-lg border-white/10 group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all duration-500 font-bold">
                      Analyze Architecture
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Premium Certifications Section */}
        <section id="certs" className="py-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <h2 className="text-6xl font-headline font-bold mb-6 tracking-tighter">Global Credentials</h2>
            <p className="text-2xl text-muted-foreground font-light max-w-2xl mx-auto">Validated expertise from leading industry organizations.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="glass-card rounded-[3rem] p-1.5 border-white/5 group relative"
              >
                <div className="relative aspect-[4/3] rounded-[2.8rem] overflow-hidden mb-8">
                  <Image src={cert.image} alt={cert.title} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
                    <Badge className="bg-primary/20 text-primary border-none font-bold text-[10px] uppercase tracking-widest">{cert.year}</Badge>
                  </div>
                </div>
                <div className="px-8 pb-10">
                  <h3 className="text-xl font-bold mb-2 tracking-tight flex items-center gap-3">
                    <Trophy className="w-5 h-5 text-primary" /> {cert.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-light flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500" /> {cert.issuer}
                  </p>
                </div>
                {/* Decorative element */}
                <div className="absolute top-4 right-4 bg-white/10 p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experience Timeline */}
        <section id="exp">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <h2 className="text-6xl font-headline font-bold mb-6 tracking-tighter">Career Milestones</h2>
            <p className="text-2xl text-muted-foreground font-light max-w-2xl mx-auto">Leading engineering excellence across high-growth organizations.</p>
          </motion.div>

          <div className="space-y-8 max-w-5xl mx-auto relative">
            <div className="absolute left-[40px] md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-x-1/2" />
            
            {experiences.map((exp, idx) => (
              <motion.div 
                key={exp.company}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`flex flex-col md:flex-row gap-8 items-center relative ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                <div className="w-full md:w-1/2 flex justify-center">
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="glass-card p-10 rounded-[3.5rem] border-white/5 w-full group hover:border-primary/30 transition-all duration-500"
                  >
                    <div className="flex flex-col mb-8 gap-4">
                      <div className="w-16 h-16 relative grayscale group-hover:grayscale-0 transition-all duration-700">
                        <Image src={exp.logo} alt={exp.company} fill className="object-contain" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold tracking-tight">{exp.role}</h3>
                        <p className="text-primary text-xs font-bold uppercase tracking-widest">{exp.company}</p>
                      </div>
                      <span className="text-[10px] text-muted-foreground uppercase tracking-[0.3em] font-bold bg-white/5 px-5 py-2 rounded-full h-fit w-fit">{exp.period}</span>
                    </div>
                    <ul className="space-y-4">
                      {exp.contributions.map((c, i) => (
                        <li key={i} className="text-lg text-muted-foreground flex gap-4 font-light leading-relaxed">
                          <CheckCircle2 className="w-6 h-6 text-primary/40 flex-shrink-0 mt-1" /> {c}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
                {/* Timeline Dot */}
                <div className="absolute left-[40px] md:left-1/2 top-1/2 w-4 h-4 bg-primary rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_20px_rgba(136,92,246,0.8)] z-10" />
                <div className="w-full md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact CTA */}
        <section id="contact">
          <motion.div 
            whileHover={{ scale: 0.99 }}
            className="glass-card p-12 md:p-32 rounded-[6rem] text-center relative overflow-hidden border-white/10 shadow-3xl group"
          >
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/20 via-transparent to-accent/20 opacity-30 group-hover:opacity-100 transition-opacity duration-1000" />
            <div className="relative z-10">
              <Badge variant="outline" className="mb-12 border-primary/30 bg-primary/5 text-primary-foreground px-8 py-3 text-[10px] uppercase tracking-[0.6em] font-bold rounded-full">
                Global Network Open
              </Badge>
              <h2 className="text-6xl md:text-[9rem] font-headline font-bold mb-12 tracking-tighter leading-tight">
                Let's Build the <br /> <span className="gradient-text">Unimaginable</span>.
              </h2>
              <p className="text-2xl md:text-3xl text-muted-foreground mb-16 max-w-3xl mx-auto font-light leading-relaxed">
                Available for high-stakes architecture consulting, technical leadership, and innovative product development.
              </p>
              <div className="flex flex-wrap justify-center gap-10">
                <Button size="lg" className="rounded-full px-20 h-24 bg-white text-black hover:bg-white/90 text-3xl font-bold shadow-2xl transition-all hover:scale-105 active:scale-95">
                  Start a Brief
                </Button>
              </div>
              <div className="mt-20 flex justify-center gap-12 text-muted-foreground">
                <a href={developerData.socials.github} target="_blank" className="hover:text-white transition-all hover:scale-125"><Github className="w-10 h-10" /></a>
                <a href={developerData.socials.linkedin} target="_blank" className="hover:text-white transition-all hover:scale-125"><Linkedin className="w-10 h-10" /></a>
                <a href={developerData.socials.twitter} target="_blank" className="hover:text-white transition-all hover:scale-125"><Twitter className="w-10 h-10" /></a>
                <a href={`mailto:${developerData.email}`} className="hover:text-white transition-all hover:scale-125"><Mail className="w-10 h-10" /></a>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="py-24 px-10 border-t border-white/5 bg-black/40 backdrop-blur-3xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-center md:text-left">
            <p className="text-xl font-bold text-white mb-2">{developerData.name}<span className="text-primary">.dev</span></p>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.4em] mb-4">© {new Date().getFullYear()} Senior Architect Portfolio</p>
            <p className="text-[10px] text-muted-foreground/50 uppercase tracking-[0.2em] max-w-sm">Built with Next.js 15, Framer Motion, Three.js & Generative AI Pipelines.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-10 text-[10px] uppercase tracking-[0.3em] font-bold text-muted-foreground">
            {["GitHub", "LinkedIn", "Twitter", "Email"].map(link => (
              <a key={link} href="#" className="hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-1">{link}</a>
            ))}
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