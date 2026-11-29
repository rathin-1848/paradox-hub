import { Presentation, Table2, FileText, FileType, NotebookPen, Code2, Wrench, Boxes, KanbanSquare, Sparkles, Bot, Mail, Users, GraduationCap, ClipboardCheck, AppWindow, type LucideIcon } from 'lucide-react';
const MAP: Record<string, LucideIcon> = { Presentation, Table2, FileText, FileType, NotebookPen, Code2, Wrench, Boxes, KanbanSquare, Sparkles, Bot, Mail, Users, GraduationCap, ClipboardCheck };
export const iconFor = (name: string): LucideIcon => MAP[name] ?? AppWindow;
