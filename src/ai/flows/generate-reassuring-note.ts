'use server';
/**
 * @fileOverview An AI agent that selects a reassuring note from a list of custom notes.
 *
 * - generateReassuringNote - A function that handles the selection of a reassuring note.
 * - GenerateReassuringNoteInput - The input type for the generateReassuringNote function.
 * - GenerateReassuringNoteOutput - The return type for the generateReassuringNote function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateReassuringNoteInputSchema = z.object({
  notes: z.array(z.string()).describe('An array of custom reassuring notes.'),
});
export type GenerateReassuringNoteInput = z.infer<
  typeof GenerateReassuringNoteInputSchema
>;

const GenerateReassuringNoteOutputSchema = z.object({
  selectedNote: z.string().describe('The selected reassuring note.'),
});
export type GenerateReassuringNoteOutput = z.infer<
  typeof GenerateReassuringNoteOutputSchema
>;

export async function generateReassuringNote(
  input: GenerateReassuringNoteInput
): Promise<GenerateReassuringNoteOutput> {
  return generateReassuringNoteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateReassuringNotePrompt',
  input: {schema: GenerateReassuringNoteInputSchema},
  output: {schema: GenerateReassuringNoteOutputSchema},
  prompt: `Given the following list of notes, select the most reassuring and relevant note. Return ONLY the selected note. Do not include any other text.

Notes:
{{#each notes}}- {{{this}}}
{{/each}}`,
});

const generateReassuringNoteFlow = ai.defineFlow(
  {
    name: 'generateReassuringNoteFlow',
    inputSchema: GenerateReassuringNoteInputSchema,
    outputSchema: GenerateReassuringNoteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
