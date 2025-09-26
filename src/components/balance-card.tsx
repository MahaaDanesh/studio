'use client';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

export function BalanceCard() {
    const [isVisible, setIsVisible] = useState(true);
    const balance = 25480.75;

    return (
        <Card className="shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Available Balance</CardTitle>
                <Button variant="ghost" size="icon" onClick={() => setIsVisible(!isVisible)} aria-label={isVisible ? "Hide balance" : "Show balance"}>
                    {isVisible ? <EyeOff className="h-4 w-4 text-muted-foreground" /> : <Eye className="h-4 w-4 text-muted-foreground" />}
                </Button>
            </CardHeader>
            <CardContent>
                <div className="text-4xl font-bold font-headline">
                    {isVisible ? `₹${balance.toLocaleString('en-IN')}` : '₹ ••••••'}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                    Your financial wellness at a glance
                </p>
            </CardContent>
        </Card>
    )
}
