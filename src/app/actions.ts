"use server";

import { generateReassuringNote } from "@/ai/flows/generate-reassuring-note";
import { categorizedNotes, type NoteCategory } from "@/lib/notes";

type GetReassuringNoteForCategoryInput = {
  category: NoteCategory;
};

export async function getReassuringNoteForCategory(
  input: GetReassuringNoteForCategoryInput
): Promise<string> {
  try {
    const notesForCategory = categorizedNotes[input.category];
    if (!notesForCategory || notesForCategory.length === 0) {
      // Fallback if category has no notes
      const allNotes = Object.values(categorizedNotes).flat();
      return allNotes[Math.floor(Math.random() * allNotes.length)] || "I love you!";
    }

    const result = await generateReassuringNote({ notes: notesForCategory });
    if (!result || !result.selectedNote) {
      // Fallback in case AI fails
      return notesForCategory[Math.floor(Math.random() * notesForCategory.length)];
    }
    return result.selectedNote;
  } catch (error) {
    console.error("Error generating reassuring note for category:", error);
    // Fallback on error
    const notesForCategory = categorizedNotes[input.category] || [];
    if (notesForCategory.length > 0) {
        return notesForCategory[Math.floor(Math.random() * notesForCategory.length)];
    }
    const allNotes = Object.values(categorizedNotes).flat();
    return allNotes[Math.floor(Math.random() * allNotes.length)] || "I love you!";
  }
}
