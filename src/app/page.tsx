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
  CheckCircle2,
  BookOpen,
  MapPin,
  Phone,
  Gamepad2,
  TrophyIcon,
  Medal,
  Verified
} from "lucide-react";

import { ThreeHero } from "@/components/ThreeHero";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ProjectModal } from "@/components/ProjectModal";
import { 
  developerData, 
  skills, 
  experiences, 
  projects, 
  education,
  certifications
} from "@/lib/portfolio-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [mounted, setMounted] = useState(false);
  const [currentYear, setCurrentYear] = useState<number | null>(null);
  const { scrollYProgress } = useScroll();
  
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.9]);

  useEffect(() => {
    setMounted(true);
    setCurrentYear(new Date().getFullYear());
  }, []);

  if (!mounted) return null;

  const profilePic = PlaceHolderImages.find(img => img.id === 'profile-pic');

  return (
    <div className="min-h-screen relative selection:bg-primary/30 selection:text-white overflow-x-hidden">
      <ThreeHero />
      
      {/* Dynamic Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 p-6">
        <nav className="max-w-7xl mx-auto flex justify-between items-center glass-card rounded-full px-8 py-3 border-white/5 shadow-2xl overflow-hidden relative">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-headline font-bold tracking-tighter z-10"
          >
            Rajeel<span className="text-primary">.dev</span>
          </motion.div>
          <div className="hidden md:flex gap-8 items-center z-10">
            {["Work", "Stack", "Exp", "Edu", "Certs", "Contact"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-[10px] font-bold hover:text-primary transition-colors uppercase tracking-[0.2em]"
              >
                {item}
              </a>
            ))}
            <div className="h-6 w-[1px] bg-border mx-2" />
            <div className="flex gap-4 items-center">
              <a href={developerData.socials.github} target="_blank" className="hover:text-primary transition-all hover:scale-110"><Github className="w-5 h-5" /></a>
              <a href={developerData.socials.linkedin} target="_blank" className="hover:text-primary transition-all hover:scale-110"><Linkedin className="w-5 h-5" /></a>
              <ThemeToggle />
            </div>
          </div>
          <div className="md:hidden">
            <ThemeToggle />
          </div>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-24 space-y-64">
        {/* Hero Section */}
        <section id="hero" className="min-h-[90vh] flex flex-col md:flex-row items-center justify-between gap-12 relative">
          <motion.div 
            style={{ opacity: heroOpacity, scale: heroScale }}
            className="w-full md:w-3/5 z-10"
          >
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <Badge variant="outline" className="mb-8 border-primary/30 bg-primary/5 text-primary-foreground px-6 py-2.5 text-[10px] uppercase tracking-[0.4em] font-bold rounded-full">
                <motion.span 
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="flex items-center"
                >
                  <Sparkles className="w-3 h-3 mr-3 text-primary" /> Senior Full-Stack & AI Architect
                </motion.span>
              </Badge>
              <h1 className="text-6xl md:text-[8rem] font-headline font-bold mb-8 leading-[0.85] tracking-tighter">
                Designing <br />
                <span className="gradient-text">Future-Proof</span> <br />
                Systems.
              </h1>
              <p className="text-lg md:text-2xl text-muted-foreground mb-12 max-w-2xl leading-relaxed font-light">
                {developerData.bio} Expert in <span className="text-foreground font-medium underline decoration-primary/50">Next.js</span> and <span className="text-foreground font-medium underline decoration-primary/50">Agentic AI</span> architectures.
              </p>
              <div className="flex flex-wrap gap-6">
                <Button size="lg" className="rounded-full px-12 gap-4 h-20 bg-primary text-white hover:bg-primary/90 group shadow-2xl shadow-primary/30 text-xl font-bold">
                  Explore Work <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </Button>
                <Button variant="outline" size="lg" className="rounded-full px-12 gap-4 h-20 border-primary/20 hover:bg-primary/5 text-xl">
                  Contact Me
                </Button>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotateY: 30 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="w-full md:w-2/5 relative flex justify-center perspective-1000"
          >
            <div className="relative w-[340px] h-[440px] md:w-[500px] md:h-[640px] rounded-[5rem] overflow-hidden glass-card p-3 group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-transparent to-accent/40 z-10 group-hover:opacity-0 transition-opacity duration-1000" />
              <div className="relative w-full h-full rounded-[4.8rem] overflow-hidden">
                {profilePic && (
                  <Image 
                    src={profilePic.imageUrl} 
                    alt={profilePic.description} 
                    fill 
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
                    data-ai-hint={profilePic.imageHint}
                  />
                )}
              </div>
              
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-8 -right-8 glass-card p-8 rounded-3xl z-20 shadow-2xl"
              >
                <div className="text-4xl font-black text-primary">AI</div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mt-2">Agent Specialist</div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-12 -left-8 glass-card p-8 rounded-3xl z-20 shadow-2xl"
              >
                <div className="flex items-center gap-4">
                  <div className="w-4 h-4 rounded-full bg-green-500 shadow-[0_0_20px_rgba(34,197,94,0.6)] animate-pulse" />
                  <span className="text-[11px] uppercase tracking-[0.2em] font-bold">Remote Ready</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Technical Arsenal */}
        <section id="stack">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="mb-24"
          >
            <h2 className="text-7xl font-headline font-bold mb-8 tracking-tighter flex items-center gap-8">
              <Terminal className="text-primary w-16 h-16" /> Tech Ecosystem
            </h2>
            <p className="text-2xl text-muted-foreground font-light max-w-3xl leading-relaxed">
              Leveraging a state-of-the-art stack for autonomous agents and high-performance digital infrastructure.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { 
                title: "Frontend Architecture", 
                icon: <Code2 className="text-primary" />, 
                items: skills.frontend, 
                desc: "React, Next.js, and high-fidelity UI frameworks like Shadcn & Aceternity." 
              },
              { 
                title: "Backend & Full-Stack", 
                icon: <Database className="text-accent" />, 
                items: [...skills.backend, ...skills.specialized.slice(0, 1)], 
                desc: "Python/Django, Node.js, and specialized Agentic AI frameworks." 
              },
              { 
                title: "Systems & Infrastructure", 
                icon: <ShieldCheck className="text-primary" />, 
                items: skills.devops, 
                desc: "Docker, Kubernetes, AWS S3, and modern CI/CD automation." 
              }
            ].map((category, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                whileHover={{ y: -15 }}
              >
                <Card className="glass-card border-none rounded-[4rem] p-10 h-full hover:bg-white/5 dark:hover:bg-white/5 transition-all duration-700 group">
                  <CardContent className="pt-10">
                    <div className="bg-primary/10 w-20 h-20 rounded-3xl flex items-center justify-center mb-12 group-hover:rotate-12 transition-transform duration-500">
                      {category.icon}
                    </div>
                    <h4 className="text-3xl font-bold mb-6 tracking-tight">{category.title}</h4>
                    <p className="text-lg text-muted-foreground mb-10 font-light leading-relaxed">{category.desc}</p>
                    <div className="flex flex-wrap gap-3">
                      {category.items.map(s => (
                        <Badge key={s.name} variant="outline" className="border-border/50 bg-background/20 px-5 py-2.5 text-xs font-medium hover:bg-primary hover:text-white hover:border-primary transition-all cursor-default rounded-2xl">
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

        {/* Projects Showcase */}
        <section id="work">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12"
          >
            <div className="max-w-3xl">
              <h2 className="text-7xl font-headline font-bold mb-8 tracking-tighter">Selected Architecture</h2>
              <p className="text-2xl text-muted-foreground font-light leading-relaxed">A showcase of scalable CRMs, AI agents, and enterprise infrastructure.</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {projects.map((project, idx) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer rounded-[5rem] overflow-hidden glass-card h-[650px] relative border-border/20 shadow-3xl"
              >
                <div className="absolute inset-0 z-0">
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    className="object-cover opacity-30 group-hover:opacity-60 group-hover:scale-110 transition-all duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                </div>
                
                <div className="absolute inset-0 z-10 p-16 flex flex-col justify-end">
                  <Badge className="w-fit mb-8 bg-primary/20 text-primary border-none px-6 py-2.5 font-bold uppercase tracking-[0.2em] text-[10px] rounded-full">
                    {project.category}
                  </Badge>
                  <h3 className="text-5xl font-headline font-bold mb-6 tracking-tighter group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-xl text-muted-foreground mb-12 line-clamp-3 font-light max-w-xl leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex gap-6">
                    <Button variant="outline" className="rounded-full px-12 py-8 text-xl border-border/40 group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all duration-500 font-bold">
                      View Architecture
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experience Timeline */}
        <section id="exp">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-32"
          >
            <h2 className="text-7xl font-headline font-bold mb-8 tracking-tighter">Career Milestones</h2>
            <p className="text-2xl text-muted-foreground font-light max-w-3xl mx-auto leading-relaxed">
              Driving digital transformation for companies in Pakistan and Canada.
            </p>
          </motion.div>

          <div className="space-y-12 max-w-5xl mx-auto relative">
            <div className="absolute left-[50px] md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-primary/30 to-transparent -translate-x-1/2" />
            
            {experiences.map((exp, idx) => (
              <motion.div 
                key={exp.company}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                className={`flex flex-col md:flex-row gap-12 items-center relative ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                <div className="w-full md:w-1/2">
                  <motion.div 
                    whileHover={{ scale: 1.03, rotate: idx % 2 === 0 ? -1 : 1 }}
                    className="glass-card p-12 rounded-[4.5rem] border-border/40 w-full group hover:border-primary/50 transition-all duration-500 shadow-2xl"
                  >
                    <div className="flex flex-col mb-10 gap-6">
                      <div className="w-20 h-20 relative grayscale group-hover:grayscale-0 transition-all duration-700 p-2 glass-card rounded-2xl">
                        <Image src={exp.logo} alt={exp.company} fill className="object-contain" />
                      </div>
                      <div>
                        <h3 className="text-3xl font-bold tracking-tight mb-2">{exp.role}</h3>
                        <p className="text-primary text-sm font-black uppercase tracking-[0.3em]">{exp.company}</p>
                      </div>
                      <span className="text-[11px] text-muted-foreground uppercase tracking-[0.4em] font-black bg-muted px-6 py-3 rounded-full w-fit">{exp.period}</span>
                    </div>
                    <ul className="space-y-6">
                      {exp.contributions.map((c, i) => (
                        <li key={i} className="text-lg text-muted-foreground flex gap-5 font-light leading-relaxed">
                          <CheckCircle2 className="w-7 h-7 text-primary/40 flex-shrink-0 mt-1" /> {c}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
                <div className="absolute left-[50px] md:left-1/2 top-1/2 w-6 h-6 bg-primary rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_30px_rgba(136,92,246,1)] z-10 border-4 border-background" />
                <div className="w-full md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Education & Personal Drive */}
        <section id="edu">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
            <div>
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="mb-20"
              >
                <h2 className="text-7xl font-headline font-bold mb-8 tracking-tighter">Academic Path</h2>
                <p className="text-2xl text-muted-foreground font-light leading-relaxed">
                  Merging technical mastery with academic and religious discipline.
                </p>
              </motion.div>
              <div className="space-y-16">
                {education.map((edu, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex gap-10 group"
                  >
                    <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <BookOpen className="text-primary w-10 h-10" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold mb-2 tracking-tight">{edu.degree}</h4>
                      <p className="text-primary text-xs font-black uppercase tracking-[0.3em] mb-4">{edu.institution}</p>
                      <p className="text-base text-muted-foreground font-medium mb-3">{edu.years}</p>
                      <p className="text-lg text-muted-foreground/70 font-light leading-relaxed italic border-l-2 border-primary/20 pl-6">{edu.achievements}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="space-y-20">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="glass-card p-16 rounded-[5rem] border-border/40 shadow-3xl"
              >
                <h3 className="text-4xl font-headline font-bold mb-12 flex items-center gap-6">
                  <Gamepad2 className="text-primary w-10 h-10" /> Beyond the Screen
                </h3>
                <div className="grid grid-cols-2 gap-8">
                  {[
                    { label: "Cricket", icon: "🏏" },
                    { label: "High-End Gaming", icon: "🎮" },
                    { label: "Deep Hifz", icon: "📖" },
                    { label: "Skill Hunt", icon: "🔍" }
                  ].map((hobby, i) => (
                    <motion.div 
                      key={i} 
                      whileHover={{ scale: 1.05 }}
                      className="bg-muted/50 p-8 rounded-[2.5rem] flex flex-col items-center gap-6 hover:bg-primary/10 transition-colors border border-border/20"
                    >
                      <span className="text-5xl">{hobby.icon}</span>
                      <span className="font-black text-xs tracking-[0.3em] uppercase">{hobby.label}</span>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-16 p-10 bg-primary/5 rounded-[3rem] border border-primary/10 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[80px] -translate-y-1/2 translate-x-1/2" />
                  <p className="text-lg text-muted-foreground italic font-light leading-relaxed relative z-10">
                    "Currently optimizing my generative workflows on an <span className="text-foreground font-bold">Intel Core Ultra 7</span> architecture, pushing the boundaries of local AI agency."
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section id="certs">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-32"
          >
            <h2 className="text-7xl font-headline font-bold mb-8 tracking-tighter flex items-center justify-center gap-8">
              <Medal className="text-primary w-16 h-16" /> Global Credentials
            </h2>
            <p className="text-2xl text-muted-foreground font-light max-w-3xl mx-auto leading-relaxed">
              Certified technical mastery in Full-Stack Engineering and Agentic AI.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-6xl mx-auto">
            {certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                whileHover={{ y: -20, rotate: idx % 2 === 0 ? -1 : 1 }}
                className="group relative"
              >
                <div className="glass-card rounded-[4.5rem] overflow-hidden border-none p-4 h-full shadow-4xl group-hover:bg-primary/5 transition-all duration-700">
                  <div className="relative h-[400px] w-full rounded-[4rem] overflow-hidden mb-10 shadow-2xl">
                    <Image 
                      src={cert.image} 
                      alt={cert.title} 
                      fill 
                      className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                    <div className="absolute top-8 right-8 z-10">
                      <Verified className="text-primary w-12 h-12 shadow-[0_0_20px_rgba(136,92,246,0.6)]" />
                    </div>
                  </div>
                  <div className="px-10 pb-12">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <Badge className="bg-primary/20 text-primary mb-4 px-6 py-2 rounded-full font-bold tracking-widest text-[10px] uppercase">
                          {cert.issuer}
                        </Badge>
                        <h3 className="text-4xl font-headline font-black tracking-tighter leading-tight mb-2">
                          {cert.title}
                        </h3>
                      </div>
                      <span className="text-2xl font-black text-muted-foreground/30">{cert.year}</span>
                    </div>
                    <div className="flex gap-4 items-center mt-8">
                      <div className="h-[1px] flex-1 bg-border/40" />
                      <Trophy className="text-primary/40 w-6 h-6" />
                      <div className="h-[1px] flex-1 bg-border/40" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Global CTA */}
        <section id="contact">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-16 md:p-32 rounded-[7rem] text-center relative overflow-hidden border-primary/20 shadow-4xl group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-50 group-hover:opacity-100 transition-opacity duration-1000" />
            <div className="relative z-10">
              <Badge variant="outline" className="mb-16 border-primary/40 bg-primary/10 text-primary px-10 py-4 text-[11px] uppercase tracking-[0.6em] font-black rounded-full">
                Available Globally
              </Badge>
              <h2 className="text-7xl md:text-[10rem] font-headline font-bold mb-16 tracking-tighter leading-none">
                Let's Code the <br /> <span className="gradient-text">Future</span>.
              </h2>
              <div className="flex flex-wrap justify-center gap-12">
                <Button size="lg" className="rounded-full px-24 h-28 bg-foreground text-background hover:bg-primary hover:text-white text-4xl font-black shadow-4xl transition-all hover:scale-105 active:scale-95">
                  <a href={`mailto:${developerData.email}`}>Start a Brief</a>
                </Button>
              </div>
              <div className="mt-32 flex flex-col md:flex-row items-center justify-center gap-16 text-muted-foreground">
                <motion.div whileHover={{ scale: 1.1 }} className="flex items-center gap-4 cursor-default">
                  <Phone className="w-6 h-6 text-primary" />
                  <span className="text-xl font-bold">{developerData.phone}</span>
                </motion.div>
                <motion.div whileHover={{ scale: 1.1 }} className="flex items-center gap-4 cursor-default">
                  <MapPin className="w-6 h-6 text-primary" />
                  <span className="text-xl font-bold">{developerData.location}</span>
                </motion.div>
              </div>
              <div className="mt-16 flex justify-center gap-16">
                {[
                  { icon: <Github className="w-12 h-12" />, link: developerData.socials.github },
                  { icon: <Linkedin className="w-12 h-12" />, link: developerData.socials.linkedin },
                  { icon: <Mail className="w-12 h-12" />, link: `mailto:${developerData.email}` }
                ].map((social, i) => (
                  <motion.a 
                    key={i}
                    href={social.link} 
                    target="_blank" 
                    whileHover={{ scale: 1.3, rotate: 10, color: "hsl(var(--primary))" }}
                    className="text-muted-foreground transition-all"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="py-24 px-12 border-t border-border/20 bg-background/80 backdrop-blur-3xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-16">
          <div className="text-center md:text-left">
            <p className="text-3xl font-black text-foreground mb-4">{developerData.name}</p>
            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.5em] mb-6">© {currentYear} Architectural Portfolio</p>
            <p className="text-[11px] text-muted-foreground/60 uppercase tracking-[0.2em] max-w-sm leading-relaxed">
              Engineered with <span className="text-primary">Next.js 15</span>, <span className="text-primary">Three.js</span>, <span className="text-primary">Genkit AI</span> & Passion.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-12 text-[11px] uppercase tracking-[0.4em] font-black text-muted-foreground">
            {["GitHub", "LinkedIn", "Twitter", "Email"].map(link => (
              <a key={link} href="#" className="hover:text-primary transition-all border-b-2 border-transparent hover:border-primary pb-2">{link}</a>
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
