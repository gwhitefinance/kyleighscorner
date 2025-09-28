"use server";

import { generateReassuringNote } from "@/ai/flows/generate-reassuring-note";
import { categorizedNotes, reasonsToLove, type Note, type NoteCategory } from "@/lib/notes";

type GetReassuringNoteForCategoryInput = {
  category: NoteCategory;
};

function getRandomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export async function getReassuringNoteForCategory(
  input: GetReassuringNoteForCategoryInput
): Promise<Note> {
    const categoryData = categorizedNotes[input.category];
    const fallbackNote: Note = {
      text: "I love you!",
      imageUrl: "https://picsum.photos/seed/love/600/400"
    };

    if (!categoryData || categoryData.notes.length === 0) {
        return fallbackNote;
    }

    const { notes, imageUrl } = categoryData;
    
    try {
        const result = await generateReassuringNote({ notes });
        const selectedNoteText = result?.selectedNote 
            ? result.selectedNote
            : getRandomItem(notes);
        
        return { text: selectedNoteText, imageUrl };

    } catch (error) {
        console.error("Error generating reassuring note for category:", error);
        // Fallback on error
        const randomNoteText = getRandomItem(notes);
        return { text: randomNoteText, imageUrl };
    }
}

export async function getRandomReason(): Promise<string> {
  return getRandomItem(reasonsToLove) || "I love everything about you.";
}
