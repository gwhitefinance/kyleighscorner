"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Coins, PlusCircle, CheckCircle, Gift } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const goodDeeds = [
    { id: 1, description: "Washed the dishes", coins: 10, status: "pending" },
    { id: 2, description: "Planned a surprise date night", coins: 50, status: "completed" },
    { id: 3, description: "Wrote a love letter", coins: 20, status: "completed" },
    { id: 4, description: "Gave a back rub", coins: 15, status: "pending" },
]

export default function CoinsPage() {
    return (
        <div className="p-4 md:p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="font-headline text-4xl font-bold text-foreground">Our Coins</h1>
                <div className="flex items-center gap-2 font-headline text-2xl text-primary">
                    <Coins />
                    <span>250</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader className="flex flex-row justify-between items-center">
                            <CardTitle>Good Deed History</CardTitle>
                            <Button size="sm">
                                <PlusCircle className="mr-2" />
                                Add Deed
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Deed</TableHead>
                                        <TableHead className="text-right">Coins</TableHead>
                                        <TableHead className="text-center">Status</TableHead>
                                        <TableHead className="text-right">Action</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {goodDeeds.map(deed => (
                                        <TableRow key={deed.id}>
                                            <TableCell>{deed.description}</TableCell>
                                            <TableCell className="text-right font-bold text-primary">{deed.coins}</TableCell>
                                            <TableCell className="text-center">
                                                <Badge variant={deed.status === 'completed' ? 'default' : 'secondary'} className="capitalize">
                                                    {deed.status}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                {deed.status === 'pending' && <Button size="sm" variant="outline">Approve</Button>}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>
                <div>
                    <Card>
                        <CardHeader>
                            <CardTitle>Redeem Coins</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="p-4 bg-secondary rounded-lg flex justify-between items-center">
                                <div>
                                    <h3 className="font-bold">One "Get out of jail free" card</h3>
                                    <p className="text-sm text-primary font-bold">500 Coins</p>
                                </div>
                                <Button><Gift className="mr-2"/>Redeem</Button>
                            </div>
                             <div className="p-4 bg-secondary rounded-lg flex justify-between items-center">
                                <div>
                                    <h3 className="font-bold">Choose the next movie</h3>
                                    <p className="text-sm text-primary font-bold">100 Coins</p>
                                </div>
                                <Button><Gift className="mr-2"/>Redeem</Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
