"use client"

import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

export default function CalendarPage() {
    return (
        <div className="p-4 md:p-8">
            <h1 className="font-headline text-4xl font-bold text-foreground mb-8">Our Calendar</h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <Card>
                        <CardContent className="p-0">
                            <Calendar
                                mode="single"
                                className="w-full"
                            />
                        </CardContent>
                    </Card>
                </div>
                <div>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>Upcoming Dates</CardTitle>
                            <Button size="sm">
                                <PlusCircle className="mr-2 h-4 w-4" />
                                Propose Date
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-col gap-4">
                                <div className="p-4 bg-secondary rounded-lg">
                                    <h3 className="font-bold">Movie Night</h3>
                                    <p className="text-sm text-muted-foreground">December 31st, 2024</p>
                                </div>
                                <div className="p-4 bg-secondary rounded-lg">
                                    <h3 className="font-bold">Ice Skating</h3>
                                    <p className="text-sm text-muted-foreground">January 5th, 2025</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
