"use client";

import { useState, useTransition } from "react";
import { Heart, Loader2, BookHeart, Frown, Smile, BrainCircuit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getReassuringNoteForCategory } from "./actions";
import { useToast } from "@/hooks/use-toast";
import type { NoteCategory } from "@/lib/notes";

export default function Home() {
  const [note, setNote] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [selectedCategory, setSelectedCategory] = useState<NoteCategory | null>(null);
  const { toast } = useToast();

  const categories: { name: NoteCategory, icon: React.ElementType }[] = [
    { name: "overwhelmed", icon: BrainCircuit },
    { name: "stressed", icon: Frown },
    { name: "sad", icon: Frown },
    { name: "missing me", icon: BookHeart },
  ];

  const handleGetNote = (category: NoteCategory) => {
    setNote(null);
    setSelectedCategory(category);
    startTransition(async () => {
      try {
        const result = await getReassuringNoteForCategory({ category });
        setNote(result);
      } catch (error) {
        console.error(error);
        toast({
          title: "Oh no!",
          description: "Something went wrong trying to get a note. Please try again.",
          variant: "destructive",
        });
      }
    });
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 text-center">
      <main className="flex w-full max-w-2xl flex-col items-center">
        <div className="mb-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Heart className="h-12 w-12 text-primary" />
          <h1 className="font-headline text-5xl font-bold text-foreground md:text-6xl">
            Kyleigh's Corner
          </h1>
        </div>
        <p className="mb-8 text-lg text-muted-foreground md:text-xl">
          Hey beautiful, how are you feeling? Pick one and I'll have a little note for you.
        </p>
        
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {categories.map(({ name, icon: Icon }) => (
            <Button
              key={name}
              onClick={() => handleGetNote(name)}
              disabled={isPending}
              variant="outline"
              className="flex flex-col h-24 w-24 capitalize"
            >
              <Icon className="h-8 w-8 mb-2" />
              {name}
            </Button>
          ))}
        </div>

        <div className="mt-8 h-48 w-full">
          {isPending && selectedCategory && (
             <div className="flex justify-center items-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
             </div>
          )}
          {note && !isPending && (
            <Card className="animate-in fade-in-50 duration-700">
              <CardContent className="p-6">
                <p className="font-body text-xl italic text-foreground">
                  "{note}"
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
      <footer className="absolute bottom-4 text-sm text-muted-foreground">
        Made with ❤️ for the one and only.
      </footer>
    </div>
  );
}
