"use client";

import { useState } from "react";
import { Copy, RefreshCw, AlertCircle, FileJson } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tool } from "@/types";
import { copyToClipboard } from "@/lib/utils";
import { toast } from "sonner";
import { js_beautify } from "js-beautify";

export default function JsonFormatter({ tool }: { tool: Tool }) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleFormat = () => {
    if (!input.trim()) {
      setError("Please enter some JSON to format.");
      return;
    }
    
    try {
      // First parse to validate
      const parsed = JSON.parse(input);
      // Then format
      const formatted = js_beautify(JSON.stringify(parsed), {
        indent_size: 2,
        space_in_empty_paren: true,
      });
      setOutput(formatted);
      setError(null);
    } catch (e: any) {
      setError(`Invalid JSON: ${e.message}`);
      setOutput("");
    }
  };

  const handleCopy = async () => {
    if (!output) return;
    try {
      await copyToClipboard(output);
      toast.success("JSON copied to clipboard!");
    } catch (e) {
      toast.error("Failed to copy text.");
    }
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
    setError(null);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Input JSON</label>
            <Button variant="ghost" size="sm" onClick={handleClear} className="h-8 text-muted-foreground">
              Clear
            </Button>
          </div>
          <Textarea
            placeholder="Paste your unformatted JSON here..."
            className="min-h-[400px] font-mono text-sm resize-y"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          {error && (
            <div className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 p-3 rounded-lg">
              <AlertCircle className="h-4 w-4" />
              {error}
            </div>
          )}
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Formatted Output</label>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopy}
              disabled={!output}
              className="h-8 gap-1.5"
            >
              <Copy className="h-3.5 w-3.5" />
              Copy
            </Button>
          </div>
          <Textarea
            readOnly
            placeholder="Formatted JSON will appear here..."
            className="min-h-[400px] font-mono text-sm bg-muted/50 resize-y"
            value={output}
          />
        </div>
      </div>

      <div className="flex justify-center pt-4">
        <Button
          size="lg"
          variant="gradient"
          onClick={handleFormat}
          className="gap-2 w-full max-w-sm"
        >
          <FileJson className="h-5 w-5" />
          Format JSON
        </Button>
      </div>
    </div>
  );
}
