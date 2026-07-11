"use strict";
/**
 * API version compatibility contract.
 *
 * The app syncs with the API only when their versions are compatible; otherwise
 * sync is disabled but the app stays fully usable offline (ARCHITECTURE §3.3).
 * The server exposes its version at `GET /api/version` -> { version }.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.API_COMPATIBILITY = exports.API_VERSION = void 0;
exports.isApiVersionCompatible = isApiVersionCompatible;
/**
 * The API contract version this package describes.
 * Must equal the `version` in bbh-api's package.json (served by GET /api/version)
 * and the app's `API_VERSION` constant.
 */
exports.API_VERSION = "0.0.1";
/**
 * App contract version -> the set of server API versions it can sync with.
 *
 * Exact-match today, but kept as a table so version ranges can be introduced
 * later without touching call sites. Add an entry whenever a breaking API
 * change ships a new `API_VERSION`.
 */
exports.API_COMPATIBILITY = {
    "0.0.1": ["0.0.1"]
};
/**
 * Whether an app built against `appApiVersion` may sync with a server reporting
 * `serverApiVersion`. Unknown app versions fall back to exact-match.
 */
function isApiVersionCompatible(serverApiVersion, appApiVersion = exports.API_VERSION) {
    const compatible = exports.API_COMPATIBILITY[appApiVersion];
    if (compatible) {
        return compatible.includes(serverApiVersion);
    }
    return serverApiVersion === appApiVersion;
}
//# sourceMappingURL=apiVersion.js.map