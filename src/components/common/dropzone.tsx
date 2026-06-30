"use client";

import { useCallback, useState } from "react";
import { useDropzone, Accept } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, X, File, ImageIcon, Music, Video, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatBytes } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface DropzoneProps {
  onFileAccepted: (file: File) => void;
  accept?: Accept;
  maxSize?: number;
  maxFiles?: number;
  label?: string;
  description?: string;
  className?: string;
}

function getFileIcon(file: File) {
  if (file.type.startsWith("image/")) return <ImageIcon className="h-8 w-8" />;
  if (file.type.startsWith("audio/")) return <Music className="h-8 w-8" />;
  if (file.type.startsWith("video/")) return <Video className="h-8 w-8" />;
  if (file.type === "application/pdf") return <FileText className="h-8 w-8" />;
  return <File className="h-8 w-8" />;
}

export function Dropzone({
  onFileAccepted,
  accept,
  maxSize = 50 * 1024 * 1024, // 50MB
  maxFiles = 1,
  label = "Drop your file here",
  description = "or click to browse",
  className,
}: DropzoneProps) {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(
    (acceptedFiles: File[], rejectedFiles: { errors: { message: string }[] }[]) => {
      if (rejectedFiles.length > 0) {
        const err = rejectedFiles[0].errors[0];
        setError(err.message);
        return;
      }
      if (acceptedFiles.length > 0) {
        const f = acceptedFiles[0];
        setFile(f);
        setError(null);
        onFileAccepted(f);
      }
    },
    [onFileAccepted]
  );

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept,
    maxSize,
    maxFiles,
    multiple: maxFiles > 1,
  });

  const removeFile = () => {
    setFile(null);
    setError(null);
  };

  if (file) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className={cn(
          "relative flex items-center gap-4 rounded-2xl border border-primary/30 bg-primary/5 p-5",
          className
        )}
      >
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          {getFileIcon(file)}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate">{file.name}</p>
          <p className="text-xs text-muted-foreground">{formatBytes(file.size)}</p>
        </div>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={removeFile}
          className="shrink-0"
          aria-label="Remove file"
        >
          <X className="h-4 w-4" />
        </Button>
      </motion.div>
    );
  }

  return (
    <div className={className}>
      <div
        {...getRootProps()}
        id="file-dropzone"
        className={cn(
          "relative flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-10 text-center transition-all duration-200 cursor-pointer",
          isDragActive && !isDragReject
            ? "border-primary bg-primary/5 scale-[1.01]"
            : isDragReject
            ? "border-destructive bg-destructive/5"
            : "border-border hover:border-primary/40 hover:bg-muted/50"
        )}
      >
        <input {...getInputProps()} id="file-input" />

        <AnimatePresence mode="wait">
          {isDragActive ? (
            <motion.div
              key="active"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-2"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Upload className="h-7 w-7" />
              </div>
              <p className="text-base font-semibold text-primary">Drop it here!</p>
            </motion.div>
          ) : (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-3"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                <Upload className="h-7 w-7" />
              </div>
              <div>
                <p className="text-base font-semibold">{label}</p>
                <p className="text-sm text-muted-foreground mt-0.5">{description}</p>
              </div>
              <p className="text-xs text-muted-foreground/60">
                Max size: {formatBytes(maxSize)}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {error && (
        <p className="mt-2 text-sm text-destructive flex items-center gap-1.5">
          <X className="h-3.5 w-3.5" />
          {error}
        </p>
      )}
    </div>
  );
}
