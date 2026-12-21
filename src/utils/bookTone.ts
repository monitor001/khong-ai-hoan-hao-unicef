import type { BookId } from '../types';

export function bookIdToTone(bookId: BookId): 'indigo' | 'amber' | 'teal' {
  if (bookId === 'tri-tue') return 'indigo';
  if (bookId === 'hanh-vi') return 'amber';
  return 'teal';
}
