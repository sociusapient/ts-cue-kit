// Pick the cue line for a wake: the newest human room row wins over later peer rows.
const ROOM_ROW = /^\[(\d+)\]\s+\d{1,2}:\d{2}\s+(?:AM|PM)\s+([^·\n]+?)\s+·[^\n]*?:\s*(.*)$/gm;

export interface RoomRow {
  seq: string;
  speaker: string;
  text: string;
}

export interface CueInfo {
  text: string;
  label: string;
}

export function roomRows(input: string): RoomRow[] {
  const out: RoomRow[] = [];
  for (const m of String(input ?? "").matchAll(ROOM_ROW)) {
    const speaker = (m[2] ?? "").trim();
    const body = (m[3] ?? "").trim();
    if (speaker === "self" || speaker === "system") continue;
    if (body) out.push({ seq: m[1] ?? "", speaker, text: body });
  }
  return out;
}

export function cueInfo(input: string, aiSpeakers: readonly string[] = ["peer"]): CueInfo {
  const rows = roomRows(input);
  if (!rows.length) return { text: "", label: "" };
  const humans = rows.filter((r) => !aiSpeakers.includes(r.speaker));
  const row = (humans.length ? humans[humans.length - 1] : rows[rows.length - 1])!;
  return { text: row.text.replace(/\s+/g, " ").trim(), label: `${row.speaker} #${row.seq}` };
}

export function cueLine(input: string, aiSpeakers: readonly string[] = ["peer"]): string {
  const info = cueInfo(input, aiSpeakers);
  if (!info.text) return "";
  return `cue [${info.label}]: ${info.text.slice(0, 80)}`;
}
