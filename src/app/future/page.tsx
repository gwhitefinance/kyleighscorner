"use client"

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { PlusCircle, Trash2 } from "lucide-react";

type Goal = {
    id: number;
    text: string;
    completed: boolean;
};

const initialGoals: Goal[] = [
    { id: 1, text: "Move in together", completed: false },
    { id: 2, text: "Get married", completed: false },
    { id: 3, text: "Travel to Japan", completed: false },
    { id: 4, text: "Have our first child", completed: false },
]

export default function FuturePage() {
    const [goals, setGoals] = useState<Goal[]>(initialGoals);
    const [newGoal, setNewGoal] = useState("");

    const handleAddGoal = () => {
        if (newGoal.trim() === "") return;
        const newGoalObject: Goal = {
            id: Date.now(),
            text: newGoal.trim(),
            completed: false,
        };
        setGoals([...goals, newGoalObject]);
        setNewGoal("");
    };

    const handleToggleGoal = (id: number) => {
        setGoals(goals.map(goal =>
            goal.id === id ? { ...goal, completed: !goal.completed } : goal
        ));
    };

    const handleDeleteGoal = (id: number) => {
        setGoals(goals.filter(goal => goal.id !== id));
    };

    return (
        <div className="p-4 md:p-8">
            <h1 className="font-headline text-4xl font-bold text-foreground mb-8">Our Future Timeline</h1>
            <Card>
                <CardHeader>
                    <CardTitle>Our Dreams & Goals</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex gap-2 mb-6">
                        <Input 
                            value={newGoal}
                            onChange={(e) => setNewGoal(e.target.value)}
                            placeholder="Add a new goal..."
                            onKeyDown={(e) => e.key === 'Enter' && handleAddGoal()}
                        />
                        <Button onClick={handleAddGoal}>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add
                        </Button>
                    </div>

                    <div className="space-y-4">
                        {goals.map(goal => (
                            <div key={goal.id} className="flex items-center gap-4 p-4 bg-secondary rounded-lg">
                                <Checkbox 
                                    id={`goal-${goal.id}`}
                                    checked={goal.completed}
                                    onCheckedChange={() => handleToggleGoal(goal.id)}
                                />
                                <label 
                                    htmlFor={`goal-${goal.id}`}
                                    className={`flex-1 text-lg ${goal.completed ? 'line-through text-muted-foreground' : 'text-foreground'}`}
                                >
                                    {goal.text}
                                </label>
                                <Button variant="ghost" size="icon" onClick={() => handleDeleteGoal(goal.id)}>
                                    <Trash2 className="h-4 w-4 text-muted-foreground" />
                                </Button>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
