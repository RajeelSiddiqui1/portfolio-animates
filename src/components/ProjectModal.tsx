"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ExternalLink, Github, Sparkles, X, Loader2 } from "lucide-react";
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
        desiredTone: 'engaging',
        outputCount: 2,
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
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0 border-none glass-morphism rounded-2xl shadow-2xl">
        <div className="relative w-full aspect-video">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="p-8">
          <DialogHeader className="mb-6">
            <div className="flex justify-between items-start">
              <div>
                <DialogTitle className="text-4xl font-headline mb-2">{project.title}</DialogTitle>
                <DialogDescription className="text-lg text-muted-foreground">
                  {project.description}
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <section>
                <h3 className="text-xl font-headline mb-3 text-primary">Overview</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {project.longDescription}
                </p>
              </section>

              <section className="p-6 rounded-xl bg-secondary/30 border border-primary/10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-headline flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-accent" />
                    AI-Enhanced Narrative
                  </h3>
                  <Button 
                    onClick={handleGenerateAiSummary} 
                    disabled={isLoadingAi}
                    variant="outline"
                    size="sm"
                    className="gap-2"
                  >
                    {isLoadingAi ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                    Optimize with AI
                  </Button>
                </div>
                
                {aiSummaries.length > 0 ? (
                  <div className="space-y-4">
                    {aiSummaries.map((summary, idx) => (
                      <p key={idx} className="text-sm italic border-l-2 border-accent pl-4 py-1">
                        "{summary}"
                      </p>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    Click the button above to generate AI-enhanced project descriptions based on your senior technical background.
                  </p>
                )}
              </section>
            </div>

            <div className="space-y-6">
              <section>
                <h3 className="text-sm font-headline uppercase tracking-wider text-muted-foreground mb-3">Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" className="px-3 py-1">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </section>

              <div className="flex flex-col gap-3">
                <Button className="w-full gap-2" asChild>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </a>
                </Button>
                <Button variant="outline" className="w-full gap-2" asChild>
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4" /> View Source
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
