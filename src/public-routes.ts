/**
 * Public routes (contract §3.8, from 2.6): the routes of a module's API that scripts may call with an API token,
 * declared in an OpenAPI 3.1 document at the root of the module's archive.
 */

/** The file, at the root of the archive, that declares the module's public routes. A module without it has none. */
export const PUBLIC_ROUTES_FILE = 'openapi.json';

/** The OpenAPI version the document is written in. */
export const PUBLIC_ROUTES_OPENAPI_VERSION = '3.1';

/**
 * The extension every operation carries, naming the permission it requires: one of the module's
 * `declared_permissions`, written in full (`<module>:<resource_type>:<action>`). Shown, not enforced, by the core —
 * the module checks permissions as for any route (§4.2).
 */
export const PUBLIC_ROUTE_PERMISSION = 'x-satelite-permission';

/**
 * Codes the core answers a request made with an API token with, before anything reaches a module (§3.5, §4.1). A
 * script reads them; a module never sees them.
 */
export type ApiTokenRefusalCode =
  /** The request matches no public route: by method and path, it is not in the module's document. */
  | 'ROUTE_NOT_PUBLIC'
  /** The public API is turned off on the instance. */
  | 'API_DISABLED'
  /** Beyond the number of requests a token may make in a minute; `Retry-After` says when to try again. */
  | 'API_RATE_LIMITED'
  /** A session cookie and an API token in the same request. */
  | 'SESSION_AND_TOKEN';
