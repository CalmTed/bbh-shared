/**
 * API version compatibility contract.
 *
 * The app syncs with the API only when their versions are compatible; otherwise
 * sync is disabled but the app stays fully usable offline.
 * The server exposes its version at `GET /api/version` -> { version }.
 */

/**
 * The API contract version this package describes.
 * Must equal the `version` in bbh-api's package.json (served by GET /api/version)
 * and the app's `API_VERSION` constant.
 */
export const API_VERSION = "0.0.1";

/** Response body of `GET /api/version`. */
export interface ApiVersionResponse {
  version: string;
  /** When the server was built, as an ISO time; older servers do not say. */
  built?: string;
}

/**
 * App contract version -> the set of server API versions it can sync with.
 *
 * Exact-match today, but kept as a table so version ranges can be introduced
 * later without touching call sites. Add an entry whenever a breaking API
 * change ships a new `API_VERSION`.
 */
export const API_COMPATIBILITY: Readonly<Record<string, readonly string[]>> = {
  "0.0.1": ["0.0.1"]
};

/**
 * Whether an app built against `appApiVersion` may sync with a server reporting
 * `serverApiVersion`. Unknown app versions fall back to exact-match.
 */
export function isApiVersionCompatible(
  serverApiVersion: string,
  appApiVersion: string = API_VERSION
): boolean {
  const compatible = API_COMPATIBILITY[appApiVersion];
  if (compatible) {
    return compatible.includes(serverApiVersion);
  }
  return serverApiVersion === appApiVersion;
}
