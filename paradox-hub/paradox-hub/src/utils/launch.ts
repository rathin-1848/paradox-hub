import type { AppDef } from '../types';
import { canLaunch } from '../config/apps';
/** Opens the configured URL in a new tab. No tokens or user data are appended to the URL. */
export function openApp(app: AppDef, record: (id: string) => void) {
  if (!canLaunch(app)) return;
  record(app.id);
  window.open(app.url, '_blank', 'noopener,noreferrer');
}
