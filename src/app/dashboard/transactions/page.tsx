'use client'
import { TransactionList } from "@/components/transaction-list";
import { Button } from "@/components/ui/button";
import { summarizeTransactionHistory } from "@/ai/flows/summarize-transaction-history";
import { transactions } from "@/lib/data";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Sparkles } from "lucide-react";
import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
  } from "@/components/ui/alert-dialog"

export default function TransactionsPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [summary, setSummary] = useState('');
    const [isSummaryOpen, setIsSummaryOpen] = useState(false);
    const { toast } = useToast();

    const handleSummarize = async () => {
        setIsLoading(true);
        try {
            const transactionString = transactions.map(t => `${t.type} of ₹${t.amount} on ${t.timestamp.toLocaleDateString()}`).join('\n');
            const result = await summarizeTransactionHistory({
                userId: 'u1',
                transactionHistory: transactionString,
            });
            setSummary(result.summary);
            setIsSummaryOpen(true);
        } catch (error) {
            toast({
                variant: 'destructive',
                title: "AI Summary Failed",
                description: "Could not generate transaction summary."
            })
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold font-headline">Transaction History</h1>
                <Button onClick={handleSummarize} disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Sparkles className="mr-2 h-4 w-4" />}
                    Get AI Summary
                </Button>
            </div>
            <TransactionList showTitle={false} />

             <AlertDialog open={isSummaryOpen} onOpenChange={setIsSummaryOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle>Transaction Summary</AlertDialogTitle>
                    <AlertDialogDescription>
                        {summary}
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                    <Button onClick={() => setIsSummaryOpen(false)}>Close</Button>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    )
}
