"use client";

import { useState, useEffect } from "react";
import { Copy, RefreshCw, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tool } from "@/types";
import { copyToClipboard } from "@/lib/utils";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function PasswordGenerator({ tool }: { tool: Tool }) {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
  });

  const generatePassword = () => {
    let charset = "";
    if (options.uppercase) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (options.lowercase) charset += "abcdefghijklmnopqrstuvwxyz";
    if (options.numbers) charset += "0123456789";
    if (options.symbols) charset += "!@#$%^&*()_+~`|}{[]:;?><,./-=";

    if (!charset) {
      toast.error("Please select at least one character type.");
      return;
    }

    let newPassword = "";
    const array = new Uint32Array(length);
    window.crypto.getRandomValues(array);

    for (let i = 0; i < length; i++) {
      newPassword += charset[array[i] % charset.length];
    }

    setPassword(newPassword);
  };

  useEffect(() => {
    generatePassword();
  }, [length, options]);

  const handleCopy = async () => {
    if (!password) return;
    try {
      await copyToClipboard(password);
      toast.success("Password copied to clipboard!");
    } catch (e) {
      toast.error("Failed to copy password.");
    }
  };

  const getStrengthColor = () => {
    if (length < 8) return "bg-red-500";
    if (length < 12) return "bg-yellow-500";
    if (length < 16) return "bg-green-500";
    return "bg-emerald-500";
  };
  
  const getStrengthLabel = () => {
    if (length < 8) return "Weak";
    if (length < 12) return "Fair";
    if (length < 16) return "Strong";
    return "Very Strong";
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Output Display */}
      <div className="relative group">
        <div className="flex items-center justify-between bg-muted/50 border border-border rounded-2xl p-4 sm:p-6 transition-colors group-hover:border-primary/50">
          <div className="font-mono text-xl sm:text-2xl md:text-3xl font-medium tracking-wider break-all select-all">
            {password || "Select options to generate"}
          </div>
          <div className="flex items-center gap-2 shrink-0 ml-4">
            <Button variant="ghost" size="icon" onClick={generatePassword} title="Regenerate">
              <RefreshCw className="h-5 w-5" />
            </Button>
            <Button variant="gradient" size="icon" onClick={handleCopy} title="Copy">
              <Copy className="h-5 w-5 text-white" />
            </Button>
          </div>
        </div>
      </div>

      {/* Strength Indicator */}
      <div className="space-y-2">
        <div className="flex justify-between items-center text-sm">
          <span className="font-medium text-muted-foreground">Strength: {getStrengthLabel()}</span>
        </div>
        <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
          <div className={cn("h-full transition-all duration-300", getStrengthColor())} style={{ width: `${Math.min((length / 32) * 100, 100)}%` }} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-card border border-border/50 rounded-2xl p-6">
        {/* Length Slider */}
        <div className="space-y-6 md:col-span-2">
          <div className="flex justify-between items-center">
            <label className="font-medium">Password Length</label>
            <span className="text-xl font-bold text-primary">{length}</span>
          </div>
          <Slider
            value={[length]}
            min={4}
            max={64}
            step={1}
            onValueChange={(val) => setLength(val[0])}
          />
        </div>

        {/* Options */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium cursor-pointer" htmlFor="uppercase">Uppercase (A-Z)</label>
            <Switch
              id="uppercase"
              checked={options.uppercase}
              onCheckedChange={(c) => setOptions((p) => ({ ...p, uppercase: c }))}
            />
          </div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium cursor-pointer" htmlFor="lowercase">Lowercase (a-z)</label>
            <Switch
              id="lowercase"
              checked={options.lowercase}
              onCheckedChange={(c) => setOptions((p) => ({ ...p, lowercase: c }))}
            />
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium cursor-pointer" htmlFor="numbers">Numbers (0-9)</label>
            <Switch
              id="numbers"
              checked={options.numbers}
              onCheckedChange={(c) => setOptions((p) => ({ ...p, numbers: c }))}
            />
          </div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium cursor-pointer" htmlFor="symbols">Symbols (!@#$)</label>
            <Switch
              id="symbols"
              checked={options.symbols}
              onCheckedChange={(c) => setOptions((p) => ({ ...p, symbols: c }))}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
