export type Status = 'available' | 'beta' | 'under-development' | 'coming-soon';
export type Category = 'Productivity' | 'Developer Tools' | 'Artificial Intelligence' | 'Communication' | 'Education';

export interface ReleaseNote { version: string; date?: string; notes: string[] }

export interface AppDef {
  id: string;
  name: string;
  description: string;
  category: Category;
  icon: string;            // lucide icon name, see src/utils/icons.ts
  color: string;           // theme color (hex)
  url: string;             // '' until a real URL exists. Launch is disabled without it.
  version?: string;
  status: Status;
  features: string[];
  featured?: boolean;
  overview?: string;
  requirements?: string;
  privacy?: string;
  offline?: 'yes' | 'partial' | 'no';
  connectivity?: 'local' | 'online' | 'mixed';
  releaseNotes?: ReleaseNote[];
  repo?: string;
  docs?: string;
  screenshots?: string[];
}

export interface UpdateItem {
  id: string; date: string; type: 'announcement' | 'version' | 'feature' | 'fix'; title: string; body: string; appId?: string;
}
