"use client";

import { useState, useTransition } from "react";
import { Heart, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getReassuringNote } from "./actions";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [note, setNote] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleGetNote = () => {
    // Clear previous note before fetching a new one
    setNote(null);
    startTransition(async () => {
      try {
        const result = await getReassuringNote();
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
          Hey beautiful, whenever you need a little reminder of how amazing you are, just press the button below.
        </p>
        
        <Button onClick={handleGetNote} disabled={isPending} size="lg" className="min-w-[200px] bg-primary hover:bg-primary/90 text-primary-foreground">
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Thinking...
            </>
          ) : (
            "A little note for you"
          )}
        </Button>

        <div className="mt-8 h-48 w-full">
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
