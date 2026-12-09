import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import {
  getCommandOutput,
  getUnknownCommandMessage,
  parseCommandInput,
  type TerminalLine,
} from "../../lib/terminal";
import { siteConfig } from "../../data/site.config";
import { say, type Locale } from "../../i18n/locales";

interface LiveTerminalProps {
  locale: Locale;
  bootSequence: readonly string[];
}

const PROMPT = `${siteConfig.terminal.user}:~$`;
const LINK = /(https?:\/\/[^\s]+|\/(?:en\/)?projects\/[a-z0-9-]+)/g;

function LineText({ text }: { text: string }) {
  const parts = text.split(LINK);
  return parts.map((part, index) => {
    const isLink = part.startsWith("http") || part.startsWith("/");
    if (!isLink) return <span key={index}>{part}</span>;
    const external = part.startsWith("http");
    return (
      <a
        key={index}
        href={part}
        className="text-accent-red underline decoration-accent-red/70 underline-offset-2"
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        onClick={(event) => event.stopPropagation()}
      >
        {part}
      </a>
    );
  });
}

export default function LiveTerminal({ locale, bootSequence }: LiveTerminalProps) {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [input, setInput] = useState("");
  const [bootComplete, setBootComplete] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    let index = 0;

    const typeBootLine = async () => {
      if (cancelled || index >= bootSequence.length) {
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

  useEffect(() => {
    if (bootComplete) inputRef.current?.focus();
  }, [bootComplete]);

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
      if (!trimmed) return;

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
    [appendOutput, input, locale],
  );

  const hint = say(
    locale,
    "Puedes escribir aquí. Prueba help y pulsa Enter.",
    "You can type here. Try help and press Enter.",
    "Можно писать здесь. Попробуй help и нажми Enter.",
  );

  return (
    <div
      className="w-full max-w-3xl cursor-text border border-accent-red/70 bg-black/40 p-4 font-mono text-sm leading-relaxed text-[#ccc] focus-within:border-accent-red"
      onClick={() => inputRef.current?.focus()}
      role="region"
      aria-label={hint}
    >
      <p className="mb-3 text-xs tracking-wide text-accent-yellow">{hint}</p>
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
            <LineText text={line.text} />
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-2">
        <label htmlFor="terminal-input" className="shrink-0 text-accent-yellow">
          {PROMPT}
        </label>
        <input
          id="terminal-input"
          ref={inputRef}
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="help"
          className="min-w-0 flex-1 border-none bg-transparent text-text-light caret-accent-yellow outline-none placeholder:text-[#5b776a]"
          spellCheck={false}
          autoComplete="off"
          aria-label={hint}
        />
      </form>
    </div>
  );
}
