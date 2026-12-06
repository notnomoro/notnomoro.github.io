import { getTranslations, type SiteTranslations } from "../i18n/translations";
import type { Locale } from "../i18n/locales";
import { siteConfig } from "../data/site.config";

export type TerminalLine = {
  type: "input" | "output" | "error";
  text: string;
};

export const TERMINAL_COMMANDS = [
  "help",
  "status",
  "whoami",
  "skills",
  "projects",
  "clear",
] as const;

export type TerminalCommand = (typeof TERMINAL_COMMANDS)[number];

export function isTerminalCommand(value: string): value is TerminalCommand {
  return (TERMINAL_COMMANDS as readonly string[]).includes(value);
}

export function getCommandOutput(
  command: TerminalCommand,
  locale: Locale,
): string[] {
  const t = getTranslations(locale);

  switch (command) {
    case "help":
      return [...t.terminal.help];
    case "status":
      return [
        `${t.status.focusLabel}: ${t.status.focus}`,
        `${t.status.labsLabel}: ${t.status.activeLabs.join(", ")}`,
        `${t.status.deployLabel}: ${t.status.lastDeploy}`,
      ];
    case "whoami":
      return [siteConfig.name, t.whoami.role, t.whoami.location];
    case "skills":
      return Object.entries(t.skills).flatMap(([group, items]) => [
        `${group}: ${items.join(", ")}`,
      ]);
    case "projects":
      return [...t.terminal.projectsList];
    case "clear":
      return [];
    default:
      return [];
  }
}

export function parseCommandInput(input: string): TerminalCommand | null {
  const normalized = input.trim().toLowerCase();
  return isTerminalCommand(normalized) ? normalized : null;
}

export function getUnknownCommandMessage(input: string, locale: Locale): string {
  return getTranslations(locale).terminal.unknownCommand(input);
}

export function getTerminalMessages(locale: Locale): SiteTranslations["terminal"] {
  return getTranslations(locale).terminal;
}
