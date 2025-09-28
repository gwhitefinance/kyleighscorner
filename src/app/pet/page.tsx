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
            <path d="M 50,180 C 50,120 150,120 150,180 Z" fill="#F4A261" />
            <path d="M 70,180 C 70,150 130,150 130,180 Z" fill="#FFFFFF" />

            {/* Head */}
            <path d="M 70,70 C 50,110 150,110 130,70 C 130,40 70,40 70,70 Z" fill="#F4A261" />
            
            {/* Ears */}
            <path d="M 65,55 C 55,35 85,45 75,65" fill="#F4A261" />
            <path d="M 135,55 C 145,35 115,45 125,65" fill="#F4A261" />
            <path d="M 70,55 C 65,45 80,50 75,60" fill="#E76F51" />
            <path d="M 130,55 C 135,45 120,50 125,60" fill="#E76F51" />

            {/* Eyes */}
            <circle cx="85" cy="80" r="10" fill="white" />
            <circle cx="115" cy="80" r="10" fill="white" />
            <circle cx="88" cy="80" r="4" fill="black" />
            <circle cx="112" cy="80" r="4" fill="black" />

            {/* Nose and mouth */}
            <path d="M 98,90 L 102,90 L 100,94 Z" fill="#E76F51" />
            <path d="M 90,98 C 95,102 105,102 110,98" stroke="black" strokeWidth="1" fill="none" />
            
            {/* Whiskers */}
            <path d="M 60,80 L 75,85" stroke="black" strokeWidth="1" fill="none" />
            <path d="M 60,90 L 75,90" stroke="black" strokeWidth="1" fill="none" />
            <path d="M 140,80 L 125,85" stroke="black" strokeWidth="1" fill="none" />
            <path d="M 140,90 L 125,90" stroke="black" strokeWidth="1" fill="none" />

            {/* Paws */}
            <circle cx="65" cy="170" r="12" fill="#F4A261" />
            <circle cx="135" cy="170" r="12" fill="#F4A261" />

             {/* Tail */}
            <path d="M 145,150 C 180,120 180,80 150,100" stroke="#E76F51" strokeWidth="10" fill="none" strokeLinecap="round" />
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
