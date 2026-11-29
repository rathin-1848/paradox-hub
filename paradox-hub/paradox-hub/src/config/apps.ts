import type { AppDef, Category, Status } from '../types';

/**
 * CENTRAL APPLICATION REGISTRY
 * - Add an object to APPS and it appears everywhere (home, launcher, switcher, details, stats).
 * - Set `url` to the real hosted address to enable Launch. Launch needs a non-empty http(s) url
 *   AND status 'available' or 'beta'. No placeholder URLs are shipped.
 * - Fill optional fields (version, repo, docs, offline, connectivity, requirements, privacy,
 *   screenshots, releaseNotes) only with true facts. Missing data shows as "Not yet specified".
 * - Initial status is 'under-development' for every app: change it when you know better.
 */
const mk = (
  id: string, name: string, description: string, category: Category, icon: string, color: string,
  features: string[], extra: Partial<AppDef> = {}, status: Status = 'under-development',
): AppDef => ({ id, name, description, category, icon, color, url: '', status, features, ...extra });

export const APPS: AppDef[] = [
  mk('slides', 'Paradox Slides', 'Presentation editor.', 'Productivity', 'Presentation', '#7C3AED', ['Slide creation', 'Presentation editing'], { featured: true }),
  mk('excel', 'Paradox Excel', 'Spreadsheet editor.', 'Productivity', 'Table2', '#22C55E', ['Spreadsheet editing'], { featured: true }),
  mk('docs', 'Paradox Docs', 'Document editor.', 'Productivity', 'FileText', '#6366F1', ['Document editing'], { featured: true }),
  mk('pdf', 'Paradox PDF', 'PDF tools.', 'Productivity', 'FileType', '#EF4444', ['PDF tools']),
  mk('notes', 'Paradox Notes', 'Note-taking application.', 'Productivity', 'NotebookPen', '#F59E0B', ['Note-taking']),
  mk('code', 'Paradox Code', 'Browser-based IDE.', 'Developer Tools', 'Code2', '#22D3EE', ['Browser-based coding'], { featured: true }),
  mk('tools', 'Paradox Tools', 'Developer utilities.', 'Developer Tools', 'Wrench', '#14B8A6', ['Developer utilities']),
  mk('models', 'Paradox Models', 'Machine learning model platform.', 'Developer Tools', 'Boxes', '#A855F7', ['Machine learning models']),
  mk('projects', 'Paradox Projects', 'Project management.', 'Developer Tools', 'KanbanSquare', '#3B82F6', ['Project management']),
  mk('ai', 'Paradox AI', 'AI assistant.', 'Artificial Intelligence', 'Sparkles', '#EC4899', ['AI assistant'], { featured: true }),
  mk('agents', 'Paradox Agents', 'Automation and intelligent agents.', 'Artificial Intelligence', 'Bot', '#8B5CF6', ['Automation', 'Intelligent agents']),
  mk('mail', 'Paradox Mail', 'Internal email system.', 'Communication', 'Mail', '#0EA5E9', ['Internal email']),
  mk('connect', 'Paradox Connect', 'Technology community.', 'Communication', 'Users', '#F97316', ['Community']),
  mk('learn', 'Paradox Learn', 'Programming and technology learning.', 'Education', 'GraduationCap', '#10B981', ['Programming lessons', 'Technology lessons']),
  mk('quiz', 'Paradox Quiz', 'Interactive assessments.', 'Education', 'ClipboardCheck', '#EAB308', ['Interactive assessments']),
];

export const CATEGORIES: Category[] = ['Productivity', 'Developer Tools', 'Artificial Intelligence', 'Communication', 'Education'];

export const STATUS_LABEL: Record<Status, string> = {
  available: 'Available', beta: 'Beta', 'under-development': 'Under Development', 'coming-soon': 'Coming Soon',
};

export const canLaunch = (a: AppDef) => /^https?:\/\//i.test(a.url) && (a.status === 'available' || a.status === 'beta');
export const getApp = (id?: string) => APPS.find((a) => a.id === id);
