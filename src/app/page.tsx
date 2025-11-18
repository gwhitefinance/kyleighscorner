"use client";

import { useState, useTransition } from "react";
import { Heart, Loader2, BookHeart, Frown, BrainCircuit, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { categorizedNotes, type NoteCategory, type Note, reasonsToLove } from "@/lib/notes";
import { Countdown } from "@/components/Countdown";
import Image from "next/image";

export default function Home() {
  const [note, setNote] = useState<Note | null>(null);
  const [reason, setReason] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [isReasonPending, startReasonTransition] = useTransition();
  const [selectedCategory, setSelectedCategory] = useState<NoteCategory | string | null>(null);
  const [noteIndexes, setNoteIndexes] = useState<Record<string, number>>({});
  const [reasonIndex, setReasonIndex] = useState(0);
  const { toast } = useToast();

  const nextVisitDate = "2024-12-25T00:00:00";

  const categories: { name: NoteCategory, icon: React.ElementType, label: string }[] = [
    { name: "overwhelmed", icon: BrainCircuit, label: "Overwhelmed" },
    { name: "stressed", icon: Frown, label: "Stressed" },
    { name: "sad", icon: Frown, label: "Sad" },
    { name: "missing me", icon: BookHeart, label: "Missing Me" },
  ];

  const handleGetNote = (category: NoteCategory) => {
    setNote(null);
    setReason(null);
    setSelectedCategory(category);
    startTransition(() => {
      try {
        const categoryNotes = categorizedNotes[category].notes;
        if (!categoryNotes || categoryNotes.length === 0) {
          setNote({ text: "I love you!" });
          return;
        }

        const currentIndex = noteIndexes[category] || 0;
        const selectedNote = categoryNotes[currentIndex];
        setNote({ text: selectedNote });

        // Update index for next time, and loop back if at the end
        const nextIndex = (currentIndex + 1) % categoryNotes.length;
        setNoteIndexes(prev => ({ ...prev, [category]: nextIndex }));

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
  
  const handleGetRandomReason = () => {
    setNote(null);
    setReason(null);
    setSelectedCategory("just-because");
    startReasonTransition(() => {
       try {
        const selectedReason = reasonsToLove[reasonIndex];
        setReason(selectedReason);
        setReasonIndex(prev => (prev + 1) % reasonsToLove.length);
      } catch (error) {
        console.error(error);
        toast({
          title: "Oh no!",
          description: "Something went wrong trying to get a reason. Please try again.",
          variant: "destructive",
        });
      }
    });
  }

  const isLoading = isPending || isReasonPending;

  return (
    <div className="flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center bg-background p-4 text-center">
      <main className="flex w-full max-w-2xl flex-col items-center">
        <Countdown date={nextVisitDate} />
        <div className="mb-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Heart className="h-12 w-12 text-primary" />
          <h1 className="font-headline text-5xl font-bold text-foreground md:text-6xl">
            Kyleigh's Corner
          </h1>
        </div>
        <p className="mb-8 text-lg text-muted-foreground md:text-xl">
          Open a letter for how you're feeling...
        </p>
        
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {categories.map(({ name, icon: Icon, label }) => (
            <Button
              key={name}
              onClick={() => handleGetNote(name)}
              disabled={isLoading}
              variant="outline"
              className="flex h-28 w-28 flex-col items-center justify-center p-2 text-center"
            >
              <Icon className="mb-2 h-8 w-8" />
              <span className="whitespace-normal text-xs">{`Open when you're ${label}`}</span>
            </Button>
          ))}
           <Button
              key="just-because"
              onClick={handleGetRandomReason}
              disabled={isLoading}
              variant="outline"
              className="flex h-28 w-28 flex-col items-center justify-center p-2 text-center"
            >
              <Gift className="mb-2 h-8 w-8" />
              <span className="whitespace-normal text-xs">Just Because</span>
            </Button>
        </div>

        <div className="mt-8 min-h-[20rem] w-full">
          {isLoading && (
             <div className="flex justify-center items-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
             </div>
          )}
          {note && !isPending && (
            <Card className="animate-in fade-in-50 duration-700">
              <CardContent className="p-6">
                <p className="font-body text-xl italic text-foreground">
                  "{note.text}"
                </p>
              </CardContent>
            </Card>
          )}
          {reason && !isReasonPending && (
            <Card className="animate-in fade-in-50 duration-700">
              <CardContent className="p-6">
                 <p className="font-headline text-2xl mb-4 text-primary">A reason I love you...</p>
                <p className="font-body text-xl italic text-foreground">
                  "{reason}"
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
      <footer className="absolute bottom-4 text-sm text-muted-foreground">
        <div className="flex flex-col items-center gap-2">
            <Image 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtJdrlQKo8W5ulJusEb-wZTiXbt3LWi7IZMQ&s"
                alt="A special picture for Kyleigh"
                width={120}
                height={120}
                className="rounded-full"
            />
            <p>from Grady</p>
        </div>
      </footer>
    </div>
  );
}
