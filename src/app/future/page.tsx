"use client"

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { PlusCircle, Trash2, Heart, GraduationCap, Home, HeartHandshake } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type Milestone = {
    id: number;
    icon: React.ElementType;
    date: string;
    title: string;
    description: string;
    completed: boolean;
};

const initialMilestones: Milestone[] = [
    { id: 1, icon: Heart, date: "June 10, 2024", title: "The Day We Met", description: "Our story began.", completed: true },
    { id: 2, icon: GraduationCap, date: "Future", title: "Go to UF Together", description: "Sharing our academic journey at the University of Florida.", completed: false },
    { id: 3, icon: Home, date: "Approx. Mid-2025", title: "Move In Together", description: "Starting our life under one roof in Gainesville.", completed: false },
    { id: 4, icon: HeartHandshake, date: "Future", title: "Get Married", description: "Tying the knot and starting our forever.", completed: false },
    { id: 5, icon: Heart, date: "June 10, 2025", title: "First Anniversary", description: "Celebrating one year of love and laughter.", completed: false },
]

export default function FuturePage() {
    const [milestones, setMilestones] = useState<Milestone[]>(initialMilestones.sort((a, b) => {
        if (a.date === "Future") return 1;
        if (b.date === "Future") return -1;
        return new Date(a.date).getTime() - new Date(b.date).getTime()
    }));
    const [newMilestone, setNewMilestone] = useState("");
    const [newMilestoneDate, setNewMilestoneDate] = useState("");

    const handleAddMilestone = () => {
        if (newMilestone.trim() === "") return;
        const newMilestoneObject: Milestone = {
            id: Date.now(),
            icon: PlusCircle,
            date: newMilestoneDate || "Future",
            title: newMilestone.trim(),
            description: "",
            completed: false,
        };
        setMilestones([...milestones, newMilestoneObject].sort((a, b) => {
            if (a.date === "Future") return 1;
            if (b.date === "Future") return -1;
            return new Date(a.date).getTime() - new Date(b.date).getTime()
        }));
        setNewMilestone("");
        setNewMilestoneDate("");
    };

    const handleToggleMilestone = (id: number) => {
        setMilestones(milestones.map(milestone =>
            milestone.id === id ? { ...milestone, completed: !milestone.completed } : milestone
        ));
    };

    const handleDeleteMilestone = (id: number) => {
        setMilestones(milestones.filter(milestone => milestone.id !== id));
    };

    return (
        <div className="p-4 md:p-8 bg-background text-foreground">
            <div className="text-center mb-12">
                <h1 className="font-headline text-5xl font-bold text-foreground mb-2">Our Future Timeline</h1>
                <p className="text-lg text-muted-foreground">A journey of our love, one milestone at a time.</p>
            </div>
            
            <div className="max-w-4xl mx-auto">
                <Card className="mb-8">
                    <CardHeader>
                        <CardTitle>Add a New Milestone</CardTitle>
                        <CardDescription>Add a new dream or goal to our timeline.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col sm:flex-row gap-2">
                            <Input 
                                value={newMilestone}
                                onChange={(e) => setNewMilestone(e.target.value)}
                                placeholder="e.g., Our first vacation"
                                className="flex-grow"
                            />
                            <Input 
                                value={newMilestoneDate}
                                onChange={(e) => setNewMilestoneDate(e.target.value)}
                                placeholder="e.g., August 2025"
                                className="sm:w-48"
                            />
                            <Button onClick={handleAddMilestone} className="w-full sm:w-auto">
                                <PlusCircle className="mr-2 h-4 w-4" />
                                Add Milestone
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                <div className="relative pl-8">
                    {/* Vertical line */}
                    <div className="absolute left-12 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2"></div>
                    
                    <div className="space-y-12">
                        {milestones.map(milestone => (
                            <div key={milestone.id} className="relative flex items-start gap-8">
                                {/* Icon and Dot */}
                                <div className="z-10 flex flex-col items-center">
                                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary text-primary-foreground mb-2">
                                        <milestone.icon className="h-5 w-5"/>
                                    </div>
                                    <div className={`h-4 w-4 rounded-full border-2 ${milestone.completed ? 'bg-primary border-primary' : 'bg-background border-border'}`}></div>
                                </div>
                                
                                <div className="flex-1 mt-1">
                                    <div className="flex items-center justify-between">
                                        <Badge variant={milestone.completed ? "default" : "secondary"}>{milestone.date}</Badge>
                                        <div className="flex items-center gap-2">
                                            <Checkbox 
                                                id={`milestone-${milestone.id}`}
                                                checked={milestone.completed}
                                                onCheckedChange={() => handleToggleMilestone(milestone.id)}
                                                aria-label={`Mark ${milestone.title} as completed`}
                                            />
                                            <Button variant="ghost" size="icon" onClick={() => handleDeleteMilestone(milestone.id)} aria-label={`Delete ${milestone.title}`}>
                                                <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                                            </Button>
                                        </div>
                                    </div>
                                    <h3 className={`font-headline text-2xl font-bold mt-2 ${milestone.completed ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
                                        {milestone.title}
                                    </h3>
                                    {milestone.description && (
                                        <p className={`mt-1 text-muted-foreground ${milestone.completed ? 'line-through' : ''}`}>
                                            {milestone.description}
                                        </p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
