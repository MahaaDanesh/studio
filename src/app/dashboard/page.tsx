import { BalanceCard } from "@/components/balance-card";
import { QuickActions } from "@/components/quick-actions";
import { TransactionList } from "@/components/transaction-list";
import { user } from "@/lib/data";

export default function DashboardPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold font-headline">
                Welcome back, {user.name.split(' ')[0]}!
            </h1>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <div className="lg:col-span-1">
                    <BalanceCard />
                </div>
                <div className="lg:col-span-2">
                    <QuickActions />
                </div>
            </div>
            <TransactionList limit={5} />
        </div>
    )
}
