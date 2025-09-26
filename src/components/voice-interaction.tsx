'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Mic } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { maskSensitiveInput } from '@/ai/flows/ai-powered-masking';
import { Loader2 } from 'lucide-react';

export function VoiceInteraction() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPublic, setIsPublic] = useState(false);
  const [isMasking, setIsMasking] = useState(false);
  const { toast } = useToast();

  const handlePinInput = async () => {
    setIsMasking(true);
    try {
      const result = await maskSensitiveInput({
        sensitiveInput: '1234', // Simulated PIN input
        isPublicPlace: isPublic,
        voiceModeEnabled: true,
      });

      if (result.shouldMask && result.maskedInput) {
        toast({
          title: 'Masked Input Active',
          description: `Playing tones: ${result.maskedInput}`,
        });
      } else {
        toast({
          title: 'Secure Environment',
          description: 'PIN input is not masked.',
        });
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'AI Error',
        description: 'Could not process voice input masking.',
      });
    } finally {
      setIsMasking(false);
      setIsOpen(false);
    }
  };


  return (
    <>
      <Button
        size="icon"
        className="fixed bottom-20 md:bottom-8 right-4 sm:right-6 md:right-8 h-16 w-16 rounded-full shadow-2xl z-50"
        onClick={() => setIsOpen(true)}
        aria-label="Activate Voice Command"
      >
        <Mic className="h-8 w-8" />
      </Button>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="font-headline text-center text-2xl">Listening...</DialogTitle>
            <DialogDescription className="text-center">
              Say "Check balance", "Transfer money", or "Show history".
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center justify-center py-8">
            <div className="relative h-24 w-24">
              <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping"></div>
              <div className="relative flex items-center justify-center h-24 w-24 bg-primary rounded-full">
                <Mic className="h-10 w-10 text-primary-foreground" />
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between space-x-2 rounded-lg border p-4">
              <Label htmlFor="public-mode" className="flex flex-col space-y-1">
                <span>Public Place Mode</span>
                <span className="font-normal leading-snug text-muted-foreground">
                  Masks sensitive inputs with audio tones for privacy.
                </span>
              </Label>
              <Switch id="public-mode" checked={isPublic} onCheckedChange={setIsPublic} />
            </div>

            <Button onClick={handlePinInput} className="w-full" disabled={isMasking}>
              {isMasking ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Simulate PIN Input via Voice
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
