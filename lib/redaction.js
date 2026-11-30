// Splits "plain [[redacted]] plain" into segments for <Redactable>.
export function parseRedactions(text) {
  return text.split(/(\[\[[^\]]+\]\])/g).filter(Boolean).map((part) =>
    part.startsWith('[[') ? { redacted: true, text: part.slice(2, -2) } : { redacted: false, text: part },
  );
}
