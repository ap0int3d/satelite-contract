/**
 * Wire shape of `GET /api/modules/<code>/search` (contract §3.7). Each module answering
 * this route resolves `title`/`subtitle` to plain display text itself; the shell never
 * looks up the underlying record.
 */

/** Largest `limit` a module accepts; a larger one is refused, not lowered (contract §3.7). */
export const SEARCH_MAX_LIMIT = 25;
/** `limit` when the caller gives none. */
export const SEARCH_DEFAULT_LIMIT = 10;
/** Longest `q`, once trimmed. */
export const SEARCH_MAX_QUERY_LENGTH = 200;

/**
 * How a result matched the query (contract 2.3): the one scale shared by every module, so
 * the shell can rank modules against one another. Best first.
 */
export const SEARCH_MATCHES = ['exact', 'prefix', 'contains'] as const;
export type SearchMatch = (typeof SEARCH_MATCHES)[number];

export interface ModuleSearchResult {
  /** Matches a `entity_type` declared in the module's `search_capabilities`. */
  entity_type: string;
  id: string;
  title: string;
  subtitle?: string;
  /** Path inside this module's own route space, e.g. `/dns/zones/<id>` (contract §7.1 `link` rule). */
  link: string;
  /** From contract 2.3, optional: absent is read as `contains`. */
  match?: SearchMatch;
}

export interface ModuleSearchResponse {
  results: ModuleSearchResult[];
  /** True when more than the requested `limit` matched. */
  truncated: boolean;
}
