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
import { aiProjectSummaryGenerator } from "@/ai/flows/ai-project-summary-generator";

interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  image: string;
  link: string;
  demo: string;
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
      <DialogContent className="max-w-5xl max-h-[95vh] overflow-y-auto p-0 border-none bg-black/90 backdrop-blur-3xl rounded-[2.5rem] shadow-2xl">
        <div className="relative w-full aspect-[21/9]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          <Button 
            onClick={onClose} 
            variant="ghost" 
            size="icon" 
            className="absolute top-6 right-6 rounded-full bg-black/50 text-white hover:bg-black"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-12">
          <DialogHeader className="mb-12">
            <div className="flex flex-col md:flex-row justify-between items-start gap-6">
              <div className="max-w-2xl">
                <DialogTitle className="text-5xl font-headline font-bold mb-4 tracking-tighter">{project.title}</DialogTitle>
                <DialogDescription className="text-xl text-muted-foreground leading-relaxed">
                  {project.description}
                </DialogDescription>
              </div>
              <div className="flex gap-4">
                <Button className="rounded-full px-8 gap-2 bg-white text-black hover:bg-white/90" asChild>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    Live Case <ExternalLink className="w-4 h-4" />
                  </a>
                </Button>
                <Button variant="outline" className="rounded-full px-8 gap-2 border-white/10 hover:bg-white/5" asChild>
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4" /> Source
                  </a>
                </Button>
              </div>
            </div>
          </DialogHeader>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              <section>
                <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-primary mb-6 flex items-center gap-3">
                  <Binary className="w-4 h-4" /> Technical Deep Dive
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed font-light">
                  {project.longDescription}
                </p>
              </section>

              <section className="p-10 rounded-[2.5rem] bg-white/5 border border-white/10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                   <Sparkles className="w-32 h-32 text-primary" />
                </div>
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-headline font-bold flex items-center gap-3">
                    <Sparkles className="w-6 h-6 text-primary" />
                    AI Architectural Review
                  </h3>
                  <Button 
                    onClick={handleGenerateAiSummary} 
                    disabled={isLoadingAi}
                    variant="outline"
                    size="sm"
                    className="rounded-full px-6 border-primary/20 hover:bg-primary/5"
                  >
                    {isLoadingAi ? <Loader2 className="w-4 h-4 animate-spin" /> : "Run AI Analysis"}
                  </Button>
                </div>
                
                {aiSummaries.length > 0 ? (
                  <div className="space-y-6">
                    {aiSummaries.map((summary, idx) => (
                      <div key={idx} className="relative">
                        <p className="text-lg italic text-white/90 font-light leading-relaxed pl-8 border-l-2 border-primary/50">
                          "{summary}"
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-8 font-light tracking-wide">
                    Analyze this project's architecture through our AI pipeline to extract key senior-level engineering highlights.
                  </p>
                )}
              </section>
            </div>

            <div className="space-y-12">
              <section>
                <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-muted-foreground mb-6 flex items-center gap-3">
                  <Cpu className="w-4 h-4" /> Stack
                </h3>
                <div className="flex flex-wrap gap-3">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="outline" className="px-4 py-2 border-white/5 bg-white/5 text-sm font-light">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </section>

              <section className="p-8 rounded-[2rem] bg-primary/5 border border-primary/10">
                <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-primary mb-4 flex items-center gap-3">
                  <Layers className="w-4 h-4" /> Key Deliverables
                </h3>
                <ul className="space-y-3">
                  <li className="text-xs text-muted-foreground flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" /> Scalable API Architecture
                  </li>
                  <li className="text-xs text-muted-foreground flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" /> 99.9% Uptime Deployment
                  </li>
                  <li className="text-xs text-muted-foreground flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" /> CI/CD Automation
                  </li>
                </ul>
              </section>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}