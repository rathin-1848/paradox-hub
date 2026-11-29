/**
 * Authentication adapter (architecture only).
 * The initial version runs in Guest Mode. No passwords or tokens are stored.
 * Future: implement AuthAdapter against a secure central identity provider (e.g. OIDC with PKCE using the
 * Paradox Mail account system). Never pass tokens in URL parameters. Keep this layer separate from local-first apps.
 */
export interface ParadoxUser { id: string; displayName: string; email?: string }
export interface AuthAdapter {
  readonly kind: 'guest' | 'provider';
  getUser(): Promise<ParadoxUser | null>;
  signIn(): Promise<void>;
  signOut(): Promise<void>;
}
export const guestAdapter: AuthAdapter = {
  kind: 'guest',
  getUser: async () => null,
  signIn: async () => { throw new Error('Paradox Account sign-in is not available yet.'); },
  signOut: async () => undefined,
};
export const auth: AuthAdapter = guestAdapter;
