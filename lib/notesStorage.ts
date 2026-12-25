import { normalizeBoard, type NotesBoard } from '@/lib/notesProtocol';

const STORAGE_KEY = 'notes_saved_v1';
const MAX_NAME_LEN = 64;

export type SavedNote = {
  name: string;
  board: NotesBoard;
  updatedAt: number;
};

type SavedNotesIndex = Record<string, SavedNote>;

const normalizeName = (raw: string): string | null => {
  const name = raw.trim().slice(0, MAX_NAME_LEN);
  return name || null;
};

const readIndex = (): SavedNotesIndex => {
  if (typeof localStorage === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as SavedNotesIndex;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
};

const writeIndex = (index: SavedNotesIndex) => {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(index));
};

export const listSavedNotes = (): SavedNote[] =>
  Object.values(readIndex()).sort((a, b) => b.updatedAt - a.updatedAt);

export const saveNote = (rawName: string, board: NotesBoard): SavedNote | null => {
  const name = normalizeName(rawName);
  if (!name) return null;
  const note: SavedNote = {
    name,
    board: {
      text: board.text,
      strokes: board.strokes.map((s) => ({ ...s, points: [...s.points] })),
      cards: board.cards.map((c) => ({ ...c })),
      images: board.images.map((i) => ({ ...i })),
    },
    updatedAt: Date.now(),
  };
  const index = readIndex();
  index[name] = note;
  writeIndex(index);
  return note;
};

export const loadNote = (rawName: string): SavedNote | null => {
  const name = normalizeName(rawName);
  if (!name) return null;
  return readIndex()[name] ?? null;
};

export const deleteNote = (rawName: string): boolean => {
  const name = normalizeName(rawName);
  if (!name) return false;
  const index = readIndex();
  if (!index[name]) return false;
  delete index[name];
  writeIndex(index);
  return true;
};

export const exportNotes = (): string => JSON.stringify({ vxhNotes: 1, notes: listSavedNotes() });

/** Dopisuje notatki z pliku, nigdy nie nadpisuje istniejących. Zwraca liczbę dodanych; rzuca, gdy plik jest zły albo brakuje miejsca. */
export const importNotes = (json: string): number => {
  const file = JSON.parse(json) as { vxhNotes?: number; notes?: Partial<SavedNote>[] } | null;
  if (file?.vxhNotes !== 1 || !Array.isArray(file.notes)) throw new Error('bad_file');
  const index = readIndex();
  let added = 0;
  for (const raw of file.notes) {
    const base = typeof raw?.name === 'string' ? normalizeName(raw.name) : null;
    if (!base || !raw.board) continue;
    const board = normalizeBoard(raw.board);
    board.strokes = board.strokes.filter((s) => Array.isArray(s?.points));
    if (index[base] && JSON.stringify(index[base].board) === JSON.stringify(board)) continue;
    let name = base;
    for (let n = 2; Object.hasOwn(index, name); n += 1) name = `${base.slice(0, MAX_NAME_LEN - 6)} (${n})`;
    index[name] = { name, board, updatedAt: Number(raw.updatedAt) || Date.now() };
    added += 1;
  }
  writeIndex(index);
  return added;
};
