'use client';
import { useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { X } from "lucide-react";

interface PinInputProps {
  pin: string;
  setPin: (pin: string) => void;
  pinLength?: number;
}

export function PinInput({ pin, setPin, pinLength = 4 }: PinInputProps) {
  const handleKeyClick = (key: string) => {
    if (pin.length < pinLength) {
      setPin(pin + key);
    }
  };

  const handleDelete = () => {
    setPin(pin.slice(0, -1));
  };

  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'];

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex gap-2">
        {Array.from({ length: pinLength }).map((_, index) => (
          <div
            key={index}
            className="h-12 w-10 border-b-2 flex items-center justify-center"
          >
            {index < pin.length && <div className="h-4 w-4 rounded-full bg-primary" />}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2 w-full max-w-xs">
        {keys.map((key, index) => (
          <Button
            key={index}
            variant={key === '' ? 'ghost' : 'outline'}
            className="h-16 text-2xl font-bold"
            onClick={() => (key === 'del' ? handleDelete() : key !== '' && handleKeyClick(key))}
            disabled={key === ''}
          >
            {key === 'del' ? <X /> : key}
          </Button>
        ))}
      </div>
    </div>
  );
}
