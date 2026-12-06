import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import {
  getCommandOutput,
  getUnknownCommandMessage,
  parseCommandInput,
  type TerminalLine,
} from "../../lib/terminal";
import { siteConfig } from "../../data/site.config";
import type { Locale } from "../../i18n/locales";

interface LiveTerminalProps {
  locale: Locale;
  bootSequence: readonly string[];
}

const PROMPT = `${siteConfig.terminal.user}:~$`;

export default function LiveTerminal({ locale, bootSequence }: LiveTerminalProps) {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [input, setInput] = useState("");
  const [bootComplete, setBootComplete] = useState(false);
  const [isTypingBoot, setIsTypingBoot] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    let index = 0;

    const typeBootLine = async () => {
      if (cancelled || index >= bootSequence.length) {
        setIsTypingBoot(false);
        setBootComplete(true);
        return;
      }

      const line = bootSequence[index];
      let charIndex = 0;

      setLines((prev) => [...prev, { type: "output", text: "" }]);

      await new Promise<void>((resolve) => {
        const interval = setInterval(() => {
          if (cancelled) {
            clearInterval(interval);
            resolve();
            return;
          }

          charIndex += 1;
          setLines((prev) => {
            const next = [...prev];
            next[next.length - 1] = {
              type: "output",
              text: line.slice(0, charIndex),
            };
            return next;
          });

          if (charIndex >= line.length) {
            clearInterval(interval);
            resolve();
          }
        }, 18);
      });

      index += 1;
      await new Promise((resolve) => setTimeout(resolve, 120));
      typeBootLine();
    };

    typeBootLine();

    return () => {
      cancelled = true;
    };
  }, [bootSequence]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [lines, input]);

  const appendOutput = useCallback((outputLines: string[]) => {
    setLines((prev) => [
      ...prev,
      ...outputLines.map((text) => ({ type: "output" as const, text })),
    ]);
  }, []);

  const handleSubmit = useCallback(
    (event: FormEvent) => {
      event.preventDefault();
      const trimmed = input.trim();
      if (!trimmed || isTypingBoot) return;

      setLines((prev) => [
        ...prev,
        { type: "input", text: `${PROMPT} ${trimmed}` },
      ]);
      setInput("");

      const command = parseCommandInput(trimmed);
      if (command === "clear") {
        setLines([]);
        return;
      }

      if (command) {
        appendOutput(getCommandOutput(command, locale));
        return;
      }

      appendOutput([getUnknownCommandMessage(trimmed, locale)]);
    },
    [appendOutput, input, isTypingBoot, locale],
  );

  return (
    <div
      className="mt-6 w-full max-w-3xl border border-grid bg-black/40 p-4 font-mono text-sm leading-relaxed text-[#ccc]"
      onClick={() => inputRef.current?.focus()}
      role="region"
      aria-label="Interactive terminal"
    >
      <div
        ref={containerRef}
        className="mb-3 max-h-64 overflow-y-auto whitespace-pre-wrap"
      >
        {lines.map((line, index) => (
          <div
            key={`${line.type}-${index}`}
            className={
              line.type === "input"
                ? "text-accent-yellow"
                : line.type === "error"
                  ? "text-accent-red"
                  : "text-[#aaa]"
            }
          >
            {line.text}
          </div>
        ))}
      </div>

      {bootComplete && (
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <span className="shrink-0 text-accent-yellow">{PROMPT}</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            className="min-w-0 flex-1 border-none bg-transparent text-text-light outline-none"
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal command input"
          />
          <span className="inline-block h-4 w-2 animate-blink bg-text-light" />
        </form>
      )}
    </div>
  );
}
