'use server';
/**
 * @fileOverview An AI tool to generate alternative, more engaging, or concise descriptions for projects.
 *
 * - aiProjectSummaryGenerator - A function that handles the generation of project summaries.
 * - ProjectSummaryInput - The input type for the aiProjectSummaryGenerator function.
 * - ProjectSummaryOutput - The return type for the aiProjectSummaryGenerator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProjectSummaryInputSchema = z.object({
  title: z.string().describe('The title of the project.'),
  originalDescription: z
    .string()
    .describe('The original description of the project.'),
  technologies: z
    .array(z.string())
    .describe('A list of technologies used in the project.'),
  purpose: z
    .string()
    .optional()
    .describe('The main purpose or goal of the project.'),
  targetAudience: z
    .string()
    .optional()
    .describe('The intended audience for the project.'),
  desiredTone: z
    .enum(['engaging', 'concise', 'professional', 'creative', 'technical'])
    .optional()
    .describe('The desired tone for the generated summaries.'),
  outputCount: z
    .number()
    .int()
    .min(1)
    .max(5)
    .default(3)
    .optional()
    .describe('The number of alternative summaries to generate (1-5).'),
});
export type ProjectSummaryInput = z.infer<typeof ProjectSummaryInputSchema>;

const ProjectSummaryOutputSchema = z.object({
  suggestedSummaries: z
    .array(z.string())
    .describe('An array of alternative project summaries.'),
});
export type ProjectSummaryOutput = z.infer<typeof ProjectSummaryOutputSchema>;

export async function aiProjectSummaryGenerator(
  input: ProjectSummaryInput
): Promise<ProjectSummaryOutput> {
  return aiProjectSummaryGeneratorFlow(input);
}

const generateProjectSummaryPrompt = ai.definePrompt({
  name: 'generateProjectSummaryPrompt',
  input: {schema: ProjectSummaryInputSchema},
  output: {schema: ProjectSummaryOutputSchema},
  prompt: `You are an expert copywriter specializing in creating impactful and concise project descriptions for senior full-stack developers' portfolios.

Generate {{outputCount}} distinct alternative descriptions for the following project. Focus on making them {{desiredTone}} if specified, otherwise make them engaging and professional. Each summary should highlight the project's value and the developer's expertise.

Project Title: {{{title}}}
Original Description: {{{originalDescription}}}
Technologies Used: {{#each technologies}}- {{{this}}}\n{{/each}}{{#if purpose}}
Project Purpose: {{{purpose}}}{{/if}}{{#if targetAudience}}
Target Audience: {{{targetAudience}}}{{/if}}

Ensure the summaries are suitable for a high-end portfolio, reflecting senior-level UI/UX and technical mastery.`,
});

const aiProjectSummaryGeneratorFlow = ai.defineFlow(
  {
    name: 'aiProjectSummaryGeneratorFlow',
    inputSchema: ProjectSummaryInputSchema,
    outputSchema: ProjectSummaryOutputSchema,
  },
  async input => {
    const {output} = await generateProjectSummaryPrompt(input);
    return output!;
  }
);
