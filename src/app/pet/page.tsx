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
        width="250"
        height="250"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14.5 4.5a.5.5 0 0 0-1 0v.093c-.131.02-.26.043-.388.068-1.554.31-3.415 1.41-4.112 3.193-.17.435-.17.92-.002 1.355.138.356.33.688.568.995l-1.04 1.04c-.31.31-.722.484-1.152.484H7.25c-.43 0-.842-.174-1.152-.484l-2.01-2.01a.5.5 0 0 1 .708-.708l2.01 2.01c.147.146.34.228.544.228h.122c.203 0 .397-.082.544-.228l1.04-1.04c-.287-.36-.51-.767-.67-1.202-.236-.636-.236-1.33 0-1.966.924-2.48 3.2-3.834 5.234-4.195.14-.025.28-.046.42-.062V4.5Z" />
        <path d="M12 18.27c-2.48 0-4.5-2.02-4.5-4.5s2.02-4.5 4.5-4.5 4.5 2.02 4.5 4.5-2.02 4.5-4.5 4.5Z" />
        <path d="M14.5 13.77c0-.276.224-.5.5-.5s.5.224.5.5v2.98c0 .142-.058.278-.16.38a.5.5 0 0 1-.34.14h-5a.5.5 0 0 1-.5-.5v-2.98c0-.276.224-.5.5-.5s.5.224.5.5" />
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
