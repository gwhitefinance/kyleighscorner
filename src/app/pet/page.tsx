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
            viewBox="0 0 250 250"
            width="250"
            height="250"
        >
            <g fillRule="evenodd">
                <path
                d="M48.8 231.5c.3 1.8 2.2 3 4 2.7 1.8-.3 3-2.2 2.7-4l-6.7-36.8c-.3-1.8-2.2-3-4-2.7-1.8.3-3 2.2-2.7 4l6.7 36.8z"
                fill="#bd7201"
                />
                <path
                d="M124.2 110.3c-28.9 0-52.3 23.4-52.3 52.3 0 28.9 23.4 52.3 52.3 52.3s52.3-23.4 52.3-52.3c0-28.9-23.4-52.3-52.3-52.3z"
                fill="#ffc803"
                />
                <path
                d="M124.2 115.8c-25.8 0-46.8 21-46.8 46.8s21 46.8 46.8 46.8 46.8-21 46.8-46.8-21-46.8-46.8-46.8z"
                fill="#ffd53b"
                />
                <path
                d="M165.7 149.3c0-4-3.3-7.3-7.3-7.3s-7.3 3.3-7.3 7.3c0 4 3.3 7.3 7.3 7.3s7.3-3.2 7.3-7.3zm-65.7 0c0-4-3.3-7.3-7.3-7.3s-7.3 3.3-7.3 7.3c0 4 3.3 7.3 7.3 7.3s7.3-3.2 7.3-7.3z"
                fill="#fff"
                />
                <path
                d="M164.7 149.3c0-3.5-2.8-6.3-6.3-6.3s-6.3 2.8-6.3 6.3c0 3.5 2.8 6.3 6.3 6.3s6.3-2.8 6.3-6.3zm-65.7 0c0-3.5-2.8-6.3-6.3-6.3s-6.3 2.8-6.3 6.3c0 3.5 2.8 6.3 6.3 6.3s6.3-2.8 6.3-6.3z"
                fill="#010101"
                />
                <path
                d="M124.2 173.3c-7.8 0-14.5-3-19.1-7.7-1.1-1.1-3-1.1-4.1 0-1.1 1.1-1.1 3 0 4.1 5.7 5.9 13.9 9.3 22.8 9.3 8.9 0 17-3.3 22.8-9.3 1.1-1.1 1.1-3 0-4.1-1.1-1.1-3-1.1-4.1 0-4.6 4.7-11.3 7.7-18.3 7.7z"
                fill="#eb7e80"
                />
                <path d="M130.3 162.6c-4.4 0-8 3.6-8 8s3.6 8 8 8c4.4 0 8-3.6 8-8s-3.6-8-8-8z" fill="#eb7e80" />
                <path d="M124.2 5c-34.9 0-63.3 28.4-63.3 63.3 0 34.9 28.4 63.3 63.3 63.3s63.3-28.4 63.3-63.3C187.5 33.4 159.1 5 124.2 5z" fill="#ffc803"/>
                <path d="M124.2 10.5c-31.9 0-57.8 25.9-57.8 57.8s25.9 57.8 57.8 57.8 57.8-25.9 57.8-57.8-25.9-57.8-57.8-57.8z" fill="#ffd53b" />
                <path d="M153.2 47.3c0-3.4-2.7-6-6-6s-6 2.7-6 6c0 3.4 2.7 6 6 6s6-2.6 6-6zm-57.8 0c0-3.4-2.7-6-6-6s-6 2.7-6 6c0 3.4 2.7 6 6 6s6-2.6 6-6z" fill="#fff" />
                <path d="M152.2 47.3c0-2.8-2.2-5-5-5s-5 2.2-5 5c0 2.8 2.2 5 5 5s5-2.2 5-5zm-57.8 0c0-2.8-2.2-5-5-5s-5 2.2-5 5c0 2.8 2.2 5 5 5s5-2.2 5-5z" fill="#010101" />
                <path d="M124.2 73.3c-5.7 0-10.7-2.2-14.3-5.7-1-1-2.6-1-3.6 0-1 1-1 2.6 0 3.6 4.6 4.5 10.6 7.1 17.3 7.1s12.7-2.6 17.3-7.1c1-1 1-2.6 0-3.6s-2.6-1-3.6 0c-3.6 3.5-8.5 5.7-13.4 5.7z" fill="#eb7e80" />
                <path d="M128.2 62.6c-2.8 0-5 2.2-5 5s2.2 5 5 5c2.8 0 5-2.2 5-5s-2.2-5-5-5z" fill="#eb7e80" />
                <path d="M165.7 68.3c7.2.1 14.3.3 21.5.5 3.8 0 7.3 2.1 9.2 5.5 1.9 3.4 1.5 7.6-.9 10.6-6.1 7.6-12.2 15.2-18.3 22.8-3.3 4.1-8.5 6.6-13.9 6.6-7.3 0-14.5-3.3-21.8-6.6-7.3-3.3-14.5-6.6-21.8-9.9-7.3-3.3-14.5-6.6-21.8-9.9-3.7-1.7-6.3-5.1-6.8-9.1-.5-4 1.2-7.9 4.6-10.1 7.2-4.6 14.5-9.1 21.8-13.7 3.8-2.4 8.3-2.4 12.2 0 7.2 4.6 14.5 9.1 21.8 13.7 1.2 1.5 2.4 3 3.6 4.6z" fill="#ffc803" />
                <path d="M153.2 24.5c0-10.8-8.8-19.5-19.5-19.5-6.8 0-13 3.5-16.5 8.9-1.2-4.4-5.2-7.7-10.1-7.7-6.1 0-11 4.9-11 11s4.9 11 11 11c.1 0 .2 0 .4-.1 1.3 5.3 4.1 10 8.1 13.4 1.7-3.9 4.6-7.2 8.3-9.5-3.2-2.9-5.4-7-5.4-11.6 0-5.7 3.3-10.7 8.1-13.1 4.5 2.9 7.6 7.9 7.6 13.6 0 4.1-1.6 7.9-4.2 10.7 4.1 2 7.6 5.3 9.8 9.5 4.3-3 7.3-7.9 7.3-13.4z" fill="#ffc803" />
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
