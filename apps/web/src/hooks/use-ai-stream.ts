"use client";

import { useState, useCallback, useRef } from "react";

interface UseAiStreamOptions {
  url?: string;
  onComplete?: (content: string) => void;
  onError?: (error: Error) => void;
}

export function useAiStream(options: UseAiStreamOptions = {}) {
  const { url = "/api/ai/generate", onComplete, onError } = options;
  const [content, setContent] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  const startStream = useCallback(
    async (prompt: string) => {
      setIsStreaming(true);
      setContent("");

      abortControllerRef.current = new AbortController();

      try {
        const response = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt }),
          signal: abortControllerRef.current.signal,
        });

        if (!response.ok) {
          throw new Error("Stream request failed");
        }

        const reader = response.body?.getReader();
        if (!reader) throw new Error("No reader available");

        const decoder = new TextDecoder();
        let fullContent = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          fullContent += chunk;
          setContent(fullContent);
        }

        onComplete?.(fullContent);
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          onError?.(error);
        }
      } finally {
        setIsStreaming(false);
        abortControllerRef.current = null;
      }
    },
    [url, onComplete, onError]
  );

  const stopStream = useCallback(() => {
    abortControllerRef.current?.abort();
    setIsStreaming(false);
  }, []);

  const reset = useCallback(() => {
    setContent("");
    setIsStreaming(false);
  }, []);

  return { content, isStreaming, startStream, stopStream, reset };
}
