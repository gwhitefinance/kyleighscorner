"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bone, Heart, Soup } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

function CatIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 200 200"
            width="250"
            height="250"
        >
            <g>
                {/* Body */}
                <path d="M 50,150 C 20,100 20,80 70,80 C 120,80 120,100 150,150 L 50,150 Z" fill="#F4A261" />
                {/* Head */}
                <circle cx="100" cy="60" r="40" fill="#F4A261" />
                {/* Ears */}
                <path d="M 70,30 L 80,10 L 90,30 Z" fill="#E76F51" />
                <path d="M 110,30 L 120,10 L 130,30 Z" fill="#E76F51" />
                {/* Eyes */}
                <circle cx="90" cy="60" r="5" fill="black" />
                <circle cx="110" cy="60" r="5" fill="black" />
                {/* Nose */}
                <path d="M 98,70 L 102,70 L 100,73 Z" fill="#264653" />
                {/* Whiskers */}
                <path d="M 70,65 L 85,68" stroke="black" strokeWidth="1" fill="none" />
                <path d="M 70,70 L 85,70" stroke="black" strokeWidth="1" fill="none" />
                <path d="M 70,75 L 85,72" stroke="black" strokeWidth="1" fill="none" />
                <path d="M 130,65 L 115,68" stroke="black" strokeWidth="1" fill="none" />
                <path d="M 130,70 L 115,70" stroke="black" strokeWidth="1" fill="none" />
                <path d="M 130,75 L 115,72" stroke="black" strokeWidth="1" fill="none" />
                {/* Tail */}
                <path d="M 150,120 C 170,100 170,60 150,80" stroke="#E76F51" strokeWidth="10" fill="none" strokeLinecap="round" />
                 {/* Paws */}
                <circle cx="75" cy="145" r="10" fill="#E76F51" />
                <circle cx="125" cy="145" r="10" fill="#E76F51" />
            </g>
        </svg>
    )
}

export default function PetPage() {
    return (
        <div className="p-4 md:p-8 flex flex-col items-center">
            <h1 className="font-headline text-4xl font-bold text-foreground mb-8">Our Little Friend</h1>
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle className="text-center font-headline text-3xl">Whiskers</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex justify-center mb-6">
                       <CatIcon className="text-primary" />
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
