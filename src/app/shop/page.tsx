"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Coins } from "lucide-react";

const shopItems = [
    { name: "Top Hat", price: 50, imageUrl: "https://picsum.photos/seed/hat/200/200", hint: "black top hat" },
    { name: "Bow Tie", price: 30, imageUrl: "https://picsum.photos/seed/bowtie/200/200", hint: "red bow tie" },
    { name: "Yarn Ball", price: 20, imageUrl: "https://picsum.photos/seed/yarn/200/200", hint: "ball of yarn" },
    { name: "Mouse Toy", price: 15, imageUrl: "https://picsum.photos/seed/mouse-toy/200/200", hint: "toy mouse" },
]

export default function ShopPage() {
    return (
        <div className="p-4 md:p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="font-headline text-4xl font-bold text-foreground">Pet Shop</h1>
                <div className="flex items-center gap-2 font-headline text-2xl text-primary">
                    <Coins />
                    <span>250</span>
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {shopItems.map(item => (
                    <Card key={item.name}>
                        <CardHeader>
                            <CardTitle>{item.name}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex justify-center mb-4">
                                <Image 
                                    src={item.imageUrl}
                                    alt={item.name}
                                    width={150}
                                    height={150}
                                    className="rounded-lg object-cover"
                                    data-ai-hint={item.hint}
                                />
                            </div>
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-1 text-lg font-bold text-primary">
                                    <Coins className="h-5 w-5" />
                                    <span>{item.price}</span>
                                </div>
                                <Button>Buy</Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
