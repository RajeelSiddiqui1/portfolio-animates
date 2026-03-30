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
  Binary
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

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen relative selection:bg-primary/30 selection:text-white">
      <ThreeHero />
      
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 p-6">
        <nav className="max-w-7xl mx-auto flex justify-between items-center glass-card rounded-full px-8 py-3">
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
                className="text-xs font-medium hover:text-primary transition-colors uppercase tracking-[0.2em]"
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

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-24 space-y-32">
        {/* Hero Section */}
        <section id="hero" className="min-h-[70vh] flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <Badge variant="outline" className="mb-6 border-primary/30 bg-primary/5 text-primary-foreground px-4 py-1.5 text-[10px] uppercase tracking-[0.3em]">
              <Zap className="w-3 h-3 mr-2 text-primary" /> Senior Full Stack Architect
            </Badge>
            <h1 className="text-6xl md:text-8xl font-headline font-bold mb-8 leading-[0.95] tracking-tighter">
              Architecting <span className="gradient-text">Scalable</span> <br /> 
              Digital Ecosystems.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl leading-relaxed font-light">
              I specialize in bridging the gap between <span className="text-white font-medium">complex engineering</span> and <span className="text-white font-medium">intuitive design</span>. {developerData.bio}
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="rounded-full px-8 gap-3 h-14 bg-white text-black hover:bg-white/90 group">
                Explore Projects <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="rounded-full px-8 gap-3 h-14 border-white/10 hover:bg-white/5">
                Download CV
              </Button>
            </div>
          </motion.div>
        </section>

        {/* Bento Stats / Info */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-2 glass-card p-8 rounded-[2rem] flex flex-col justify-between min-h-[250px]"
          >
            <div className="flex justify-between items-start">
              <Terminal className="w-10 h-10 text-primary" />
              <Badge variant="secondary" className="bg-primary/10 text-primary border-none">Expert</Badge>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">Systems Architect</h3>
              <p className="text-muted-foreground text-sm">Building distributed systems that handle millions of requests with sub-100ms latency.</p>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="glass-card p-8 rounded-[2rem] flex flex-col justify-center items-center text-center gap-4"
          >
            <div className="text-5xl font-bold gradient-text">8+</div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Years Experience</div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="glass-card p-8 rounded-[2rem] flex flex-col justify-center items-center text-center gap-4"
          >
            <div className="text-5xl font-bold gradient-text">40+</div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Prod Shipments</div>
          </motion.div>
        </section>

        {/* Technical Stack (Bento) */}
        <section id="stack">
          <h2 className="text-3xl font-headline font-bold mb-12 flex items-center gap-4">
            <Binary className="text-primary w-8 h-8" /> Technical Arsenal
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="glass-card border-none rounded-[2.5rem] p-4">
              <CardContent className="pt-6">
                <div className="bg-primary/10 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
                  <Code2 className="text-primary" />
                </div>
                <h4 className="text-xl font-bold mb-4">Frontend Engineering</h4>
                <div className="flex flex-wrap gap-2">
                  {skills.frontend.map(s => (
                    <Badge key={s.name} variant="outline" className="border-white/5 bg-white/5 px-3 py-1">{s.name}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-none rounded-[2.5rem] p-4">
              <CardContent className="pt-6">
                <div className="bg-accent/10 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
                  <Database className="text-accent" />
                </div>
                <h4 className="text-xl font-bold mb-4">Backend & Infra</h4>
                <div className="flex flex-wrap gap-2">
                  {skills.backend.map(s => (
                    <Badge key={s.name} variant="outline" className="border-white/5 bg-white/5 px-3 py-1">{s.name}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-none rounded-[2.5rem] p-4">
              <CardContent className="pt-6">
                <div className="bg-primary/10 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
                  <ShieldCheck className="text-primary" />
                </div>
                <h4 className="text-xl font-bold mb-4">Performance & Security</h4>
                <div className="flex flex-wrap gap-2">
                  {skills.devops.slice(0, 4).map(s => (
                    <Badge key={s.name} variant="outline" className="border-white/5 bg-white/5 px-3 py-1">{s.name}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Experience Timeline */}
        <section id="exp">
          <h2 className="text-3xl font-headline font-bold mb-12 text-center">Professional <span className="text-primary">Trajectory</span></h2>
          <div className="space-y-4 max-w-4xl mx-auto">
            {experiences.map((exp, idx) => (
              <motion.div 
                key={exp.company}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="glass-card p-8 rounded-[2rem] flex flex-col md:flex-row gap-8 items-center"
              >
                <div className="w-16 h-16 relative flex-shrink-0 grayscale hover:grayscale-0 transition-all">
                  <Image src={exp.logo} alt={exp.company} fill className="object-contain" />
                </div>
                <div className="flex-grow">
                  <div className="flex flex-col md:flex-row justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold">{exp.role}</h3>
                      <p className="text-primary text-sm">{exp.company}</p>
                    </div>
                    <span className="text-xs text-muted-foreground uppercase tracking-widest">{exp.period}</span>
                  </div>
                  <ul className="space-y-2">
                    {exp.contributions.slice(0, 2).map((c, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex gap-2">
                        <ChevronRight className="w-4 h-4 text-primary flex-shrink-0" /> {c}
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
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-headline font-bold mb-2">Selected Works</h2>
              <p className="text-muted-foreground">High-impact engineering projects with pixel-perfect delivery.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, idx) => (
              <motion.div 
                key={project.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer rounded-[3rem] overflow-hidden glass-card h-[500px] relative"
              >
                <Image 
                  src={project.image} 
                  alt={project.title} 
                  fill 
                  className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent p-12 flex flex-col justify-end">
                  <Badge className="w-fit mb-4 bg-primary/20 text-primary border-none">Case Study</Badge>
                  <h3 className="text-4xl font-headline font-bold mb-4">{project.title}</h3>
                  <p className="text-muted-foreground mb-8 line-clamp-2">{project.description}</p>
                  <div className="flex gap-4">
                    <Button variant="outline" className="rounded-full border-white/10 group-hover:bg-primary group-hover:border-primary transition-colors">
                      View Deep Dive
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact CTA */}
        <section id="contact">
          <div className="glass-card p-12 md:p-24 rounded-[4rem] text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-primary/5 -z-10" />
            <h2 className="text-5xl md:text-7xl font-headline font-bold mb-8">Let's build the <br /> <span className="gradient-text">Future</span> together.</h2>
            <p className="text-muted-foreground text-lg mb-12 max-w-xl mx-auto">
              Open for strategic architecture consulting, technical leadership, and innovative product development.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Button size="lg" className="rounded-full px-12 h-16 bg-white text-black hover:bg-white/90 text-lg font-bold">
                Get in Touch
              </Button>
              <div className="flex items-center gap-6 text-muted-foreground">
                <a href="#" className="hover:text-white transition-colors"><Twitter className="w-6 h-6" /></a>
                <a href="#" className="hover:text-white transition-colors"><Github className="w-6 h-6" /></a>
                <a href="#" className="hover:text-white transition-colors"><Linkedin className="w-6 h-6" /></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-muted-foreground uppercase tracking-widest">© {new Date().getFullYear()} {developerData.name} — All Rights Reserved</p>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground">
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