import { transactions as allTransactions } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ArrowDownLeft, ArrowUpRight, Banknote } from "lucide-react";
import type { Transaction } from "@/lib/types";

const typeIcons = {
  deposit: <ArrowDownLeft className="h-5 w-5 text-green-500" />,
  withdrawal: <ArrowUpRight className="h-5 w-5 text-red-500" />,
  transfer: <Banknote className="h-5 w-5 text-blue-500" />,
};

const statusColors = {
    completed: 'text-green-500',
    pending: 'text-yellow-500',
    failed: 'text-red-500',
}

export function TransactionList({ limit, showTitle = true }: { limit?: number; showTitle?: boolean }) {
  const transactions = limit ? allTransactions.slice(0, limit) : allTransactions;
  return (
    <Card>
      {showTitle && (
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>Your last {transactions.length} transactions.</CardDescription>
        </CardHeader>
      )}
      <CardContent>
        <ul className="space-y-4">
          {transactions.map((tx: Transaction) => (
            <li key={tx.id} className="flex items-center space-x-4">
                <div className="p-3 rounded-full bg-muted">
                    {typeIcons[tx.type]}
                </div>
                <div className="flex-1 space-y-1">
                    <p className="font-medium leading-none">{tx.description}</p>
                    <p className="text-sm text-muted-foreground">{tx.timestamp.toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                    <p className={cn("font-bold", tx.type === 'deposit' ? 'text-green-600' : '')}>
                       {tx.type === 'deposit' ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN')}
                    </p>
                    <p className={cn("text-xs font-semibold capitalize", statusColors[tx.status])}>{tx.status}</p>
                </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
