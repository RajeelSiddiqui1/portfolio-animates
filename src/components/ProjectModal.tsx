"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ExternalLink, Github, Sparkles, X, Loader2, Binary, Cpu, Layers } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { aiProjectSummaryGenerator } from "@/ai/flows/ai-project-summary-generator";

interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  image: string;
  link?: string;
  demo?: string;
  category: string;
}

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  const [aiSummaries, setAiSummaries] = useState<string[]>([]);
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  if (!project) return null;

  const handleGenerateAiSummary = async () => {
    setIsLoadingAi(true);
    try {
      const result = await aiProjectSummaryGenerator({
        title: project.title,
        originalDescription: project.longDescription,
        technologies: project.technologies,
        desiredTone: 'professional',
        outputCount: 1,
      });
      setAiSummaries(result.suggestedSummaries);
    } catch (error) {
      console.error("AI Generation failed:", error);
    } finally {
      setIsLoadingAi(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto p-0 border-none glass-card rounded-[4rem] shadow-4xl">
        <div className="relative w-full aspect-[21/9]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <Button 
            onClick={onClose} 
            variant="ghost" 
            size="icon" 
            className="absolute top-8 right-8 rounded-full bg-background/50 text-foreground hover:bg-background h-12 w-12"
          >
            <X className="w-6 h-6" />
          </Button>
        </div>

        <div className="p-16">
          <DialogHeader className="mb-16">
            <div className="flex flex-col md:flex-row justify-between items-start gap-10">
              <div className="max-w-3xl">
                <Badge className="mb-6 bg-primary/20 text-primary border-none px-6 py-2 uppercase tracking-[0.3em] font-black text-[10px] rounded-full">
                  {project.category}
                </Badge>
                <DialogTitle className="text-6xl font-headline font-black mb-6 tracking-tighter leading-tight">
                  {project.title}
                </DialogTitle>
                <DialogDescription className="text-2xl text-muted-foreground leading-relaxed font-light">
                  {project.description}
                </DialogDescription>
              </div>
              <div className="flex gap-6">
                {project.demo && project.demo !== "#" && (
                  <Button className="rounded-full px-12 py-8 text-xl gap-3 bg-foreground text-background hover:bg-primary hover:text-white transition-all shadow-2xl" asChild>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      Live Demo <ExternalLink className="w-6 h-6" />
                    </a>
                  </Button>
                )}
                {project.link && project.link !== "#" && (
                  <Button variant="outline" className="rounded-full px-12 py-8 text-xl gap-3 border-border/50 hover:bg-primary hover:text-white transition-all" asChild>
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      <Github className="w-6 h-6" /> Source
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </DialogHeader>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2 space-y-16">
              <section>
                <h3 className="text-[11px] uppercase tracking-[0.5em] font-black text-primary mb-8 flex items-center gap-4">
                  <Binary className="w-5 h-5" /> Architectural Breakdown
                </h3>
                <p className="text-xl text-muted-foreground leading-relaxed font-light whitespace-pre-line">
                  {project.longDescription}
                </p>
              </section>

              <section className="p-12 rounded-[3.5rem] bg-primary/5 border border-primary/10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-15 transition-opacity">
                   <Sparkles className="w-48 h-48 text-primary" />
                </div>
                <div className="flex items-center justify-between mb-10">
                  <h3 className="text-2xl font-headline font-black flex items-center gap-4">
                    <Sparkles className="w-8 h-8 text-primary" />
                    AI Architectural Audit
                  </h3>
                  <Button 
                    onClick={handleGenerateAiSummary} 
                    disabled={isLoadingAi}
                    variant="outline"
                    className="rounded-full px-8 py-6 border-primary/30 hover:bg-primary hover:text-white transition-all font-bold"
                  >
                    {isLoadingAi ? <Loader2 className="w-5 h-5 animate-spin" /> : "Run AI Analysis"}
                  </Button>
                </div>
                
                <AnimatePresence mode="wait">
                  {aiSummaries.length > 0 ? (
                    <motion.div 
                      key="summaries"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-8"
                    >
                      {aiSummaries.map((summary, idx) => (
                        <div key={idx} className="relative">
                          <p className="text-xl italic text-foreground font-light leading-relaxed pl-10 border-l-4 border-primary shadow-sm bg-background/40 p-6 rounded-2xl">
                            "{summary}"
                          </p>
                        </div>
                      ))}
                    </motion.div>
                  ) : (
                    <motion.p 
                      key="placeholder"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-lg text-muted-foreground text-center py-12 font-light tracking-wide italic"
                    >
                      Initialize the AI pipeline to extract high-level architectural insights and senior-level highlights for this build.
                    </motion.p>
                  )}
                </AnimatePresence>
              </section>
            </div>

            <div className="space-y-16">
              <section>
                <h3 className="text-[11px] uppercase tracking-[0.5em] font-black text-muted-foreground mb-8 flex items-center gap-4">
                  <Cpu className="w-5 h-5" /> Infrastructure
                </h3>
                <div className="flex flex-wrap gap-4">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="outline" className="px-6 py-3 border-border/50 bg-background/50 text-base font-medium rounded-2xl">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </section>

              <section className="p-10 rounded-[3rem] bg-accent/5 border border-border/30">
                <h3 className="text-[11px] uppercase tracking-[0.5em] font-black text-primary mb-6 flex items-center gap-4">
                  <Layers className="w-5 h-5" /> Senior Benchmarks
                </h3>
                <ul className="space-y-5">
                  {[
                    "Scalable API Topology",
                    "Optimized Runtime Env",
                    "Automated CD Pipelines",
                    "High-Availability Logic"
                  ].map((benchmark, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex items-center gap-4">
                      <div className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_10px_rgba(136,92,246,0.6)]" /> {benchmark}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}