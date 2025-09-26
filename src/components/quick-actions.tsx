import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRightLeft, Landmark, MessageSquarePlus } from "lucide-react";
import Link from "next/link";

const actions = [
    { label: "Transfer", icon: ArrowRightLeft, href: "/dashboard/transfer" },
    { label: "History", icon: Landmark, href: "/dashboard/transactions" },
    { label: "Feedback", icon: MessageSquarePlus, href: "#" },
]

export function QuickActions() {
    return (
        <Card>
            <CardContent className="p-4">
                <div className="grid grid-cols-3 gap-4">
                    {actions.map(action => (
                         <Link href={action.href} key={action.label}>
                            <Button variant="outline" className="flex flex-col h-24 w-full justify-center items-center gap-2 text-muted-foreground hover:text-primary hover:bg-muted">
                                <action.icon className="h-6 w-6" />
                                <span className="text-sm font-semibold">{action.label}</span>
                            </Button>
                         </Link>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
