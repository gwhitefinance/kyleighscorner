"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { Heart, Loader2, BookHeart, Frown, BrainCircuit, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getReassuringNoteForCategory } from "./actions";
import { useToast } from "@/hooks/use-toast";
import type { NoteCategory, Note } from "@/lib/notes";
import { Countdown } from "@/components/Countdown";
import { getRandomReason } from "./actions";

export default function Home() {
  const [note, setNote] = useState<Note | null>(null);
  const [reason, setReason] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [isReasonPending, startReasonTransition] = useTransition();
  const [selectedCategory, setSelectedCategory] = useState<NoteCategory | string | null>(null);
  const { toast } = useToast();

  const nextVisitDate = "2024-12-25T00:00:00";

  const categories: { name: NoteCategory, icon: React.ElementType }[] = [
    { name: "overwhelmed", icon: BrainCircuit },
    { name: "stressed", icon: Frown },
    { name: "sad", icon: Frown },
    { name: "missing me", icon: BookHeart },
  ];

  const handleGetNote = (category: NoteCategory) => {
    setNote(null);
    setReason(null);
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
  
  const handleGetRandomReason = () => {
    setNote(null);
    setReason(null);
    setSelectedCategory("just-because");
    startReasonTransition(async () => {
      try {
        const result = await getRandomReason();
        setReason(result);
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
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 text-center">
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
        
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-5">
          {categories.map(({ name, icon: Icon }) => (
            <Button
              key={name}
              onClick={() => handleGetNote(name)}
              disabled={isLoading}
              variant="outline"
              className="flex flex-col h-24 w-24 capitalize"
            >
              <Icon className="h-8 w-8 mb-2" />
              {`Open when you're ${name}`}
            </Button>
          ))}
           <Button
              key="just-because"
              onClick={handleGetRandomReason}
              disabled={isLoading}
              variant="outline"
              className="flex flex-col h-24 w-24 capitalize"
            >
              <Gift className="h-8 w-8 mb-2" />
              Just Because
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
                {note.imageUrl && (
                   <div className="mb-4">
                     <Image
                       src={note.imageUrl}
                       alt="A special moment"
                       width={600}
                       height={400}
                       className="rounded-lg object-cover"
                       data-ai-hint="couple relationship"
                     />
                   </div>
                 )}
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
        Made with ❤️ for the one and only.
      </footer>
    </div>
  );
}
