import { useEffect, useRef, useState } from "react";
import { Badge, Button, Card } from "dil-ui";

interface CodeSnippetCardProps {
  title?: string;
  language?: string;
  code: string;
  copyLabel?: string;
  copiedLabel?: string;
}

export default function CodeSnippetCard({
  title = "TSX Usage",
  language = "tsx",
  code,
  copyLabel = "Copy TSX",
  copiedLabel = "Copied!",
}: CodeSnippetCardProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Card padding="none" className="min-w-0 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="showcase-heading text-sm font-bold text-[var(--dil-color-text)]">
            {title}
          </span>
          <Badge variant="outline" className="text-[10px]">
            {language}
          </Badge>
        </div>

        <Button
          type="button"
          variant={copied ? "success" : "outline"}
          size="xs"
          onClick={handleCopy}
          aria-live="polite"
        >
          {copied ? copiedLabel : copyLabel}
        </Button>
      </div>

      <pre className="showcase-mono m-0 max-w-full overflow-x-auto bg-[var(--dil-color-surface)] p-4 text-xs leading-relaxed text-[var(--dil-color-text)] sm:text-[13px]">
        <code>{code}</code>
      </pre>
    </Card>
  );
}
