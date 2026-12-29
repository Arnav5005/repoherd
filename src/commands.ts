export const COMMANDS = ["take", "release"] as const;
export type Command = (typeof COMMANDS)[number];

/**
 * Words people know from other bots, mapped to ours so nothing else has to change.
 */
const ALIASES: Record<string, Command> = {
  assign: "take",
  claim: "take",
  unassign: "release",
  unclaim: "release",
};

/**
 * Find /commands in a comment. A command must be alone on its line, outside code blocks,
 * block quotes and indented code, so quoting someone's "/take" never triggers anything.
 */
export function parseCommands(body: string): Command[] {
  const found = new Set<Command>();
  let inFence = false;
  for (const line of body.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (/^(```|~~~)/.test(trimmed)) {
      inFence = !inFence;
      continue;
    }
    if (inFence || /^( {4}|\t)/.test(line) || trimmed.startsWith(">")) continue;
    const match = /^\/([a-z]+)$/i.exec(trimmed);
    const word = match?.[1]?.toLowerCase();
    const name = word ? (ALIASES[word] ?? word) : undefined;
    if (name && (COMMANDS as readonly string[]).includes(name)) found.add(name as Command);
  }
  return [...found];
}
