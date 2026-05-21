"use client";

import { useCallback, useState } from "react";
import { Upload, FileText, X, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = {
  onTextExtracted: (text: string, filename: string) => void;
  isLoading: boolean;
};

export function UploadZone({ onTextExtracted, isLoading }: Props) {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [extracting, setExtracting] = useState(false);

  const extractTextFromPDF = async (pdfFile: File): Promise<string> => {
    const { getDocument, GlobalWorkerOptions } = await import("pdfjs-dist");
    GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@5.7.284/build/pdf.worker.min.mjs`;

    const arrayBuffer = await pdfFile.arrayBuffer();
    const pdf = await getDocument({ data: arrayBuffer }).promise;

    let fullText = "";
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const pageText = content.items
        .map((item) => ("str" in item ? item.str : ""))
        .join(" ");
      fullText += pageText + "\n";
    }

    return fullText.trim();
  };

  const processFile = useCallback(
    async (selectedFile: File) => {
      setError(null);

      if (selectedFile.type !== "application/pdf") {
        setError("Please upload a PDF file only.");
        return;
      }

      if (selectedFile.size > 10 * 1024 * 1024) {
        setError("File size must be under 10MB.");
        return;
      }

      setFile(selectedFile);
      setExtracting(true);

      try {
        const text = await extractTextFromPDF(selectedFile);

        if (text.length < 100) {
          setError("Could not extract text from this PDF. Try a text-based PDF.");
          setFile(null);
          return;
        }

        onTextExtracted(text, selectedFile.name);
      } catch {
        setError("Failed to read PDF. Please try a different file.");
        setFile(null);
      } finally {
        setExtracting(false);
      }
    },
    [onTextExtracted]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const dropped = e.dataTransfer.files[0];
      if (dropped) processFile(dropped);
    },
    [processFile]
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) processFile(selected);
  };

  const clearFile = () => {
    setFile(null);
    setError(null);
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      {!file ? (
        <label
          className={cn(
            "flex flex-col items-center justify-center w-full h-56 border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-200",
            isDragging
              ? "border-red-500 bg-red-50 dark:bg-red-950/20 scale-[1.02]"
              : "border-zinc-300 dark:border-zinc-700 hover:border-red-400 hover:bg-red-50/50 dark:hover:bg-red-950/10"
          )}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
        >
          <div className="flex flex-col items-center gap-3 text-center px-4">
            <div className="p-4 rounded-full bg-red-100 dark:bg-red-900/30">
              <Upload className="w-7 h-7 text-red-500" />
            </div>
            <div>
              <p className="text-base font-semibold text-zinc-800 dark:text-zinc-200">
                Drop your resume here
              </p>
              <p className="text-sm text-zinc-500 mt-1">PDF only · Max 10MB</p>
            </div>
            <span className="text-xs text-red-500 font-medium px-3 py-1 bg-red-50 dark:bg-red-950/30 rounded-full">
              Browse files
            </span>
          </div>
          <input
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={handleFileChange}
          />
        </label>
      ) : (
        <div className="flex items-center gap-4 p-4 border-2 border-green-300 dark:border-green-800 rounded-2xl bg-green-50 dark:bg-green-950/20">
          <div className="p-3 rounded-xl bg-green-100 dark:bg-green-900/30">
            <FileText className="w-6 h-6 text-green-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-zinc-800 dark:text-zinc-200 truncate">
              {file.name}
            </p>
            <p className="text-sm text-zinc-500">
              {extracting ? "Extracting text..." : "Ready to roast"}
            </p>
          </div>
          {!isLoading && (
            <button
              onClick={clearFile}
              className="p-1 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
            >
              <X className="w-4 h-4 text-zinc-500" />
            </button>
          )}
        </div>
      )}

      {error && (
        <div className="mt-3 flex items-center gap-2 text-red-600 dark:text-red-400 text-sm">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
