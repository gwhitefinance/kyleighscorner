"use server";

import { generateReassuringNote } from "@/ai/flows/generate-reassuring-note";
import { notes } from "@/lib/notes";

export async function getReassuringNote(): Promise<string> {
  try {
    const result = await generateReassuringNote({ notes });
    if (!result || !result.selectedNote) {
      // Fallback in case AI fails to return a note
      return notes[Math.floor(Math.random() * notes.length)];
    }
    return result.selectedNote;
  } catch (error) {
    console.error("Error generating reassuring note:", error);
    // Provide a random note as a fallback on error
    return notes[Math.floor(Math.random() * notes.length)];
  }
}
