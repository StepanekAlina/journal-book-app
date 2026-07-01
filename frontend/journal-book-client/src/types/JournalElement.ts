export interface JournalElement {
  id: number;
  type: 'text' | 'image';
  content: string;
  x: number;
  y: number;
  width: number;
  height: number;
  page: number;
}