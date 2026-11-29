// Only add resources that really exist. Empty lists render an honest "none yet" message.
export interface Resource { label: string; url: string; description?: string }
export const SITE = { name: 'Paradox Hub', org: 'Paradox Orbit', tagline: 'One Platform. Infinite Possibilities.', year: 2026 };
export const RESOURCES: Record<'repositories' | 'documentation' | 'contributing' | 'api' | 'bugs' | 'features', Resource[]> = {
  repositories: [], documentation: [], contributing: [], api: [], bugs: [], features: [],
};
