"use client"

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bone, Heart, Soup } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

export default function PetPage() {
    return (
        <div className="p-4 md:p-8 flex flex-col items-center">
            <h1 className="font-headline text-4xl font-bold text-foreground mb-8">Our Little Friend</h1>
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle className="text-center font-headline text-3xl">Bartholomew</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex justify-center mb-6">
                        <Image
                            src="https://picsum.photos/seed/pet/400/400"
                            alt="A cute pet"
                            width={250}
                            height={250}
                            className="rounded-full border-4 border-primary shadow-lg"
                            data-ai-hint="cute cartoon dog"
                        />
                    </div>
                    <div className="space-y-4 mb-6">
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 font-medium">
                                <Heart className="text-primary" />
                                Happiness
                            </label>
                            <Progress value={80} />
                        </div>
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 font-medium">
                                <Soup className="text-primary" />
                                Hunger
                            </label>
                            <Progress value={40} />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <Button variant="outline">
                            <Bone className="mr-2" />
                            Feed
                        </Button>
                        <Button>
                            Play
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
