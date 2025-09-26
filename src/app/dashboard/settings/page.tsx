'use client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { user } from "@/lib/data";

export default function SettingsPage() {
    return (
        <div className="space-y-6 max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold font-headline">Settings</h1>
            
            <Card>
                <CardHeader>
                    <CardTitle>Accessibility</CardTitle>
                    <CardDescription>Manage how you interact with the app.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between space-x-2 rounded-lg border p-4">
                        <Label htmlFor="voice-mode" className="flex flex-col space-y-1">
                            <span>Voice Mode</span>
                            <span className="font-normal leading-snug text-muted-foreground">
                            Enable voice commands and responses.
                            </span>
                        </Label>
                        <Switch id="voice-mode" defaultChecked={user.settings.voiceMode} />
                    </div>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle>Notifications</CardTitle>
                    <CardDescription>Control what alerts you receive.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between space-x-2 rounded-lg border p-4">
                        <Label htmlFor="notifications" className="flex flex-col space-y-1">
                            <span>Push Notifications</span>
                            <span className="font-normal leading-snug text-muted-foreground">
                            Receive alerts for transactions and reminders.
                            </span>
                        </Label>
                        <Switch id="notifications" defaultChecked={user.settings.notifications} />
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
