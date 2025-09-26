'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { PinInput } from "@/components/pin-input";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Mic, PartyPopper } from "lucide-react";
import { useRouter } from "next/navigation";
import { maskSensitiveInput } from "@/ai/flows/ai-powered-masking";

export default function TransferPage() {
    const [isConfirming, setIsConfirming] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [pin, setPin] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);
    const router = useRouter();
    const { toast } = useToast();

    const handleTransfer = (e: React.FormEvent) => {
        e.preventDefault();
        setIsConfirming(true);
    }
    
    const handleConfirmPin = () => {
        if(pin.length !== 4) {
            toast({ variant: 'destructive', title: "Invalid PIN", description: "PIN must be 4 digits." });
            return;
        }
        setIsProcessing(true);
        setTimeout(() => {
            setIsProcessing(false);
            setIsConfirming(false);
            setIsSuccess(true);
        }, 2000);
    }
    
    const handleAudioPin = async () => {
        setIsProcessing(true);
        try {
            const result = await maskSensitiveInput({ sensitiveInput: '1234', isPublicPlace: true, voiceModeEnabled: true });
            if (result.shouldMask) {
                toast({ title: 'Masked Input Active', description: `Simulating audio PIN input. Tones: ${result.maskedInput}` });
            } else {
                toast({ title: 'Secure Environment', description: `PIN input is not masked.` });
            }
            setTimeout(() => {
                setIsProcessing(false);
                setIsConfirming(false);
                setIsSuccess(true);
            }, 2000);
        } catch (e) {
            toast({ variant: 'destructive', title: 'AI Error', description: 'Could not process audio PIN.' });
            setIsProcessing(false);
        }
    }

    const handleFinish = () => {
        setIsSuccess(false);
        router.push('/dashboard');
    }

    return (
        <>
            <Card className="max-w-lg mx-auto">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Transfer Funds</CardTitle>
                    <CardDescription>Send money to anyone, securely.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleTransfer} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="recipient">Recipient</Label>
                            <Input id="recipient" placeholder="Enter name or phone number" required/>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="amount">Amount (₹)</Label>
                            <Input id="amount" type="number" placeholder="0.00" required/>
                        </div>
                        <Button type="submit" className="w-full font-bold">
                            Proceed to Transfer
                        </Button>
                    </form>
                </CardContent>
            </Card>

            <Dialog open={isConfirming} onOpenChange={setIsConfirming}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Confirm Transfer</DialogTitle>
                        <DialogDescription>Enter your 4-digit PIN to authorize this transaction.</DialogDescription>
                    </DialogHeader>
                    <PinInput pin={pin} setPin={setPin} />
                    <DialogFooter className="sm:justify-between gap-2">
                         <Button variant="outline" onClick={handleAudioPin} disabled={isProcessing}>
                            {isProcessing ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Mic className="mr-2 h-4 w-4"/>}
                            Use Audio PIN
                        </Button>
                        <Button onClick={handleConfirmPin} disabled={isProcessing}>
                             {isProcessing && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>}
                            Confirm
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <Dialog open={isSuccess} onOpenChange={setIsSuccess}>
                <DialogContent>
                    <DialogHeader className="items-center text-center">
                        <div className="p-4 bg-green-100 dark:bg-green-900 rounded-full inline-block mb-4">
                            <PartyPopper className="h-10 w-10 text-green-600 dark:text-green-400"/>
                        </div>
                        <DialogTitle className="text-2xl">Transfer Successful!</DialogTitle>
                        <DialogDescription>
                            Your transaction has been completed.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button className="w-full" onClick={handleFinish}>Done</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
