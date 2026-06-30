"use client";

import { useState, useRef, useEffect } from "react";
import QRCode from "qrcode";
import { Download, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Tool } from "@/types";
import { toast } from "sonner";
import { downloadFile } from "@/lib/utils";

export default function QrCodeGenerator({ tool }: { tool: Tool }) {
  const [text, setText] = useState("https://techtoolspro.com");
  const [size, setSize] = useState(256);
  const [darkColor, setDarkColor] = useState("#000000");
  const [lightColor, setLightColor] = useState("#ffffff");
  const [margin, setMargin] = useState(4);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !text) {
      if (!text && canvasRef.current) {
        const ctx = canvasRef.current.getContext("2d");
        if (ctx) ctx.clearRect(0, 0, size, size);
      }
      return;
    }

    QRCode.toCanvas(
      canvasRef.current,
      text,
      {
        width: size,
        margin: margin,
        color: {
          dark: darkColor,
          light: lightColor,
        },
      },
      (error) => {
        if (error) console.error(error);
      }
    );
  }, [text, size, darkColor, lightColor, margin]);

  const handleDownload = () => {
    if (!canvasRef.current || !text) return;
    
    canvasRef.current.toBlob((blob) => {
      if (blob) {
        downloadFile(blob, "qrcode.png");
        toast.success("QR Code downloaded successfully!");
      }
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
      {/* Controls */}
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium">Content / URL</label>
          <Input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter URL, text, phone, etc..."
          />
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium">Size ({size}px)</label>
          </div>
          <Slider
            value={[size]}
            min={128}
            max={1024}
            step={32}
            onValueChange={(val) => setSize(val[0])}
          />
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium">Margin ({margin})</label>
          </div>
          <Slider
            value={[margin]}
            min={0}
            max={10}
            step={1}
            onValueChange={(val) => setMargin(val[0])}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Foreground Color</label>
            <div className="flex gap-2">
              <Input
                type="color"
                value={darkColor}
                onChange={(e) => setDarkColor(e.target.value)}
                className="w-12 h-10 p-1 cursor-pointer"
              />
              <Input
                type="text"
                value={darkColor}
                onChange={(e) => setDarkColor(e.target.value)}
                className="flex-1 font-mono uppercase"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Background Color</label>
            <div className="flex gap-2">
              <Input
                type="color"
                value={lightColor}
                onChange={(e) => setLightColor(e.target.value)}
                className="w-12 h-10 p-1 cursor-pointer"
              />
              <Input
                type="text"
                value={lightColor}
                onChange={(e) => setLightColor(e.target.value)}
                className="flex-1 font-mono uppercase"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Preview */}
      <div className="flex flex-col items-center justify-center space-y-6 p-8 bg-muted/30 border border-border rounded-2xl">
        <div 
          className="bg-white p-4 rounded-xl shadow-sm border border-border/50"
          style={{ width: Math.min(size + 32, 320), height: Math.min(size + 32, 320) }}
        >
          {text ? (
            <canvas ref={canvasRef} className="w-full h-full" />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground bg-muted/50 rounded-lg">
              <QrCode className="h-12 w-12 mb-2 opacity-50" />
              <p className="text-sm">Enter content to generate</p>
            </div>
          )}
        </div>
        
        <Button 
          size="lg" 
          variant="gradient" 
          className="w-full max-w-xs gap-2"
          onClick={handleDownload}
          disabled={!text}
        >
          <Download className="h-4 w-4" />
          Download PNG
        </Button>
      </div>
    </div>
  );
}
