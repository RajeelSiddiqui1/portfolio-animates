"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Mail, 
  Phone, 
  MapPin, 
  Download, 
  ChevronRight, 
  ExternalLink,
  Code,
  Layers,
  Cpu,
  Database,
  Globe,
  Award,
  MessageSquare,
  Send,
  Loader2,
  CheckCircle2
} from "lucide-react";

import { ThreeHero } from "@/components/ThreeHero";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ProjectModal } from "@/components/ProjectModal";
import { 
  developerData, 
  skills, 
  experiences, 
  education, 
  projects, 
  certifications, 
  testimonials 
} from "@/lib/portfolio-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: "easeOut" } 
  },
};

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [activeTab, setActiveTab] = useState("frontend");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen relative font-body overflow-x-hidden">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "glass-morphism py-3 shadow-lg" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-headline font-bold gradient-text"
          >
            {developerData.name}.
          </motion.div>
          <div className="hidden md:flex gap-8 items-center">
            {["About", "Skills", "Experience", "Projects", "Contact"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-sm font-medium hover:text-primary transition-colors uppercase tracking-widest"
              >
                {item}
              </a>
            ))}
            <ThemeToggle />
          </div>
          <div className="md:hidden flex items-center gap-4">
             <ThemeToggle />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center overflow-hidden">
        <ThreeHero />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <Badge variant="outline" className="mb-4 border-primary text-primary px-4 py-1 text-sm uppercase tracking-widest">
              Available for new projects
            </Badge>
            <h1 className="text-6xl md:text-8xl font-headline font-bold mb-6 leading-tight">
              Crafting <span className="gradient-text">Echelon</span> <br /> 
              Digital Solutions
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl leading-relaxed">
              Hi, I'm <span className="text-foreground font-semibold">{developerData.name}</span>. {developerData.tagline}. {developerData.bio}
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="rounded-full px-8 gap-2 group h-12">
                View My Projects <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="rounded-full px-8 gap-2 h-12">
                Download Resume <Download className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center p-2">
            <div className="w-1 h-2 bg-primary rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* About & Skills */}
      <section id="skills" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionVariants}
            className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-headline font-bold mb-8">
                Technical <span className="text-primary">Mastery</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                As a senior developer, I bridge the gap between complex engineering requirements and high-end user experiences. My toolkit is diverse, covering every layer of the modern web stack.
              </p>
              
              <div className="space-y-4">
                <div className="flex gap-2 flex-wrap">
                  {Object.keys(skills).map((key) => (
                    <Button 
                      key={key}
                      variant={activeTab === key ? "default" : "outline"}
                      onClick={() => setActiveTab(key)}
                      className="capitalize rounded-full"
                    >
                      {key}
                    </Button>
                  ))}
                </div>
                
                <div className="grid grid-cols-1 gap-4 pt-6">
                  {(skills[activeTab as keyof typeof skills] || []).map((skill, idx) => (
                    <motion.div 
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                    >
                      <div className="flex justify-between mb-2">
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: 0.2 }}
                          className="h-full bg-primary"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square glass-morphism rounded-3xl overflow-hidden shadow-2xl relative">
                <Image 
                  src="https://picsum.photos/seed/dev-abs/800/800" 
                  alt="Abstract tech" 
                  fill 
                  className="object-cover opacity-50 mix-blend-overlay"
                />
                <div className="absolute inset-0 flex items-center justify-center p-12">
                   <div className="grid grid-cols-2 gap-8 w-full">
                      <div className="p-6 glass-morphism rounded-2xl flex flex-col items-center text-center">
                        <Code className="w-10 h-10 text-primary mb-4" />
                        <h4 className="font-headline font-bold">Frontend</h4>
                        <p className="text-xs text-muted-foreground">Modern UI/UX with Framer Motion</p>
                      </div>
                      <div className="p-6 glass-morphism rounded-2xl flex flex-col items-center text-center">
                        <Database className="w-10 h-10 text-accent mb-4" />
                        <h4 className="font-headline font-bold">Backend</h4>
                        <p className="text-xs text-muted-foreground">Scalable Architecture & APIs</p>
                      </div>
                      <div className="p-6 glass-morphism rounded-2xl flex flex-col items-center text-center">
                        <Layers className="w-10 h-10 text-primary mb-4" />
                        <h4 className="font-headline font-bold">Full Stack</h4>
                        <p className="text-xs text-muted-foreground">End-to-End Product Design</p>
                      </div>
                      <div className="p-6 glass-morphism rounded-2xl flex flex-col items-center text-center">
                        <Globe className="w-10 h-10 text-accent mb-4" />
                        <h4 className="font-headline font-bold">DevOps</h4>
                        <p className="text-xs text-muted-foreground">Cloud Deployments & Scale</p>
                      </div>
                   </div>
                </div>
              </div>
              {/* Floating accents */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 blur-3xl rounded-full" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent/20 blur-3xl rounded-full" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-secondary/10">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-headline font-bold mb-4">Work <span className="text-primary">Journey</span></h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          </div>
          
          <div className="max-w-4xl mx-auto space-y-12">
            {experiences.map((exp, idx) => (
              <motion.div 
                key={exp.company}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex flex-col md:flex-row gap-8 items-start relative"
              >
                <div className="flex-shrink-0 w-24 h-24 glass-morphism rounded-2xl flex items-center justify-center p-4 border border-primary/20">
                  <Image src={exp.logo} alt={exp.company} width={64} height={64} className="rounded-lg object-cover" />
                </div>
                <div className="flex-grow p-8 glass-morphism rounded-3xl border border-white/5 shadow-xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Layers className="w-24 h-24" />
                  </div>
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                    <div>
                      <h3 className="text-2xl font-headline font-bold">{exp.role}</h3>
                      <p className="text-primary font-medium">{exp.company}</p>
                    </div>
                    <Badge variant="secondary" className="mt-2 md:mt-0 px-4 py-1">
                      {exp.period}
                    </Badge>
                  </div>
                  <ul className="space-y-3">
                    {exp.contributions.map((point, i) => (
                      <li key={i} className="flex gap-3 text-muted-foreground text-sm">
                        <ChevronRight className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Certs */}
      <section id="education" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h3 className="text-3xl font-headline font-bold mb-10 flex items-center gap-3">
                <Award className="text-primary" /> Academic Foundation
              </h3>
              <div className="space-y-6">
                {education.map((edu) => (
                  <div key={edu.institution} className="p-6 rounded-2xl glass-morphism border border-white/5 flex gap-6 hover:translate-y-[-4px] transition-transform">
                    <div className="w-16 h-16 rounded-xl bg-secondary flex-shrink-0 flex items-center justify-center p-2 overflow-hidden">
                       <Image src={edu.logo} alt={edu.institution} width={48} height={48} className="rounded object-cover" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{edu.degree}</h4>
                      <p className="text-primary text-sm mb-2">{edu.institution} • {edu.years}</p>
                      <p className="text-muted-foreground text-sm">{edu.achievements}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-3xl font-headline font-bold mb-10 flex items-center gap-3">
                <CheckCircle2 className="text-accent" /> Professional Certifications
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {certifications.map((cert) => (
                  <div key={cert.title} className="group relative aspect-[4/3] rounded-2xl overflow-hidden glass-morphism border border-white/5">
                    <Image src={cert.image} alt={cert.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500 opacity-60" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end">
                      <h4 className="text-white font-bold leading-tight mb-1">{cert.title}</h4>
                      <p className="text-accent text-xs uppercase tracking-wider">{cert.issuer} • {cert.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-secondary/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-headline font-bold mb-4">Featured <span className="text-primary">Projects</span></h2>
              <p className="text-muted-foreground max-w-xl">A selection of my recent high-impact works, ranging from complex dashboards to high-performance e-commerce engines.</p>
            </div>
            <Button variant="link" className="text-primary gap-2 p-0 h-auto">
              View All Projects <Github className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer perspective-1000"
              >
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden glass-morphism border border-white/5 shadow-xl transition-all duration-500 group-hover:translate-y-[-8px] group-hover:shadow-primary/20">
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                    <h3 className="text-2xl font-headline font-bold mb-2">{project.title}</h3>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.slice(0, 3).map(tech => (
                        <Badge key={tech} variant="secondary" className="bg-white/10 backdrop-blur-md text-[10px] uppercase">{tech}</Badge>
                      ))}
                    </div>
                    <Button size="sm" className="w-full gap-2 rounded-full">
                      View Details <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-background overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-headline font-bold mb-4">What <span className="text-primary">Colleagues Say</span></h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          </div>
          
          <Carousel className="w-full max-w-4xl mx-auto">
            <CarouselContent>
              {testimonials.map((testimonial, idx) => (
                <CarouselItem key={idx}>
                  <div className="p-10 glass-morphism rounded-[3rem] border border-white/5 flex flex-col items-center text-center shadow-xl">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-primary/20 mb-8 p-1">
                      <Image src={testimonial.avatar} alt={testimonial.name} width={96} height={96} className="rounded-full" />
                    </div>
                    <p className="text-2xl font-light italic leading-relaxed text-muted-foreground mb-8">
                      "{testimonial.text}"
                    </p>
                    <div>
                      <h4 className="text-xl font-headline font-bold">{testimonial.name}</h4>
                      <p className="text-primary text-sm font-medium">{testimonial.role}</p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-16" />
            <CarouselNext className="hidden md:flex -right-16" />
          </Carousel>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-secondary/10 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-5xl md:text-6xl font-headline font-bold mb-8">Get In <span className="text-primary">Touch</span></h2>
              <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
                Have a vision you want to bring to life? Let's collaborate and build something extraordinary together.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 glass-morphism rounded-2xl flex items-center justify-center border border-primary/20 group-hover:bg-primary transition-colors">
                    <Mail className="w-6 h-6 text-primary group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-headline text-muted-foreground uppercase tracking-widest">Email</h4>
                    <p className="text-lg font-bold">{developerData.email}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 glass-morphism rounded-2xl flex items-center justify-center border border-primary/20 group-hover:bg-primary transition-colors">
                    <Phone className="w-6 h-6 text-primary group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-headline text-muted-foreground uppercase tracking-widest">Phone</h4>
                    <p className="text-lg font-bold">{developerData.phone}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 glass-morphism rounded-2xl flex items-center justify-center border border-primary/20 group-hover:bg-primary transition-colors">
                    <MapPin className="w-6 h-6 text-primary group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-headline text-muted-foreground uppercase tracking-widest">Location</h4>
                    <p className="text-lg font-bold">{developerData.location}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-4 mt-16">
                <Button variant="outline" size="icon" className="w-12 h-12 rounded-full glass-morphism group" asChild>
                  <a href={developerData.socials.github} target="_blank"><Github className="w-5 h-5 group-hover:text-primary" /></a>
                </Button>
                <Button variant="outline" size="icon" className="w-12 h-12 rounded-full glass-morphism group" asChild>
                  <a href={developerData.socials.linkedin} target="_blank"><Linkedin className="w-5 h-5 group-hover:text-primary" /></a>
                </Button>
                <Button variant="outline" size="icon" className="w-12 h-12 rounded-full glass-morphism group" asChild>
                  <a href={developerData.socials.twitter} target="_blank"><Twitter className="w-5 h-5 group-hover:text-primary" /></a>
                </Button>
              </div>
            </div>
            
            <div className="glass-morphism p-10 rounded-[3rem] border border-white/5 shadow-2xl">
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-headline uppercase tracking-widest text-muted-foreground">Name</label>
                    <Input placeholder="John Doe" className="bg-transparent border-white/10 h-12 focus-visible:ring-primary" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-headline uppercase tracking-widest text-muted-foreground">Email</label>
                    <Input placeholder="john@example.com" type="email" className="bg-transparent border-white/10 h-12 focus-visible:ring-primary" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-headline uppercase tracking-widest text-muted-foreground">Subject</label>
                  <Input placeholder="Project Inquiry" className="bg-transparent border-white/10 h-12 focus-visible:ring-primary" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-headline uppercase tracking-widest text-muted-foreground">Message</label>
                  <Textarea placeholder="Tell me about your project..." className="bg-transparent border-white/10 min-h-[150px] focus-visible:ring-primary" />
                </div>
                <Button className="w-full h-14 rounded-2xl text-lg font-bold gap-3 shadow-xl shadow-primary/20">
                  Send Message <Send className="w-5 h-5" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-background">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} <span className="text-foreground font-bold">{developerData.name}</span>. Built with Next.js, Three.js & Passion.
          </p>
        </div>
      </footer>

      {/* Project Modal */}
      <ProjectModal 
        project={selectedProject} 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </div>
  );
}
