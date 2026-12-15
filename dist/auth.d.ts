/**
 * Request/response bodies for the user/auth endpoints - the wire contract.
 *
 * Field names match exactly what crosses the network (see bbh-api
 * src/controller/user.controller.ts). On the app these payloads are currently
 * typed as `Record<string, any>` in src/services/fetch.ts; these interfaces
 * replace that guesswork.
 */
export type AppLanguage = "en" | "ua";
export type ProfileVisibility = "private" | "reference_link_olny" | "public";
export type DataVisibility = "private" | "public";
export type UserRights = "developer" | "admin" | "full" | "trial" | "free";
/** POST /api/user/create */
export interface CreateUserRequest {
    userName: string;
    email: string;
    password: string;
    appLanguage?: AppLanguage;
}
export interface CreateUserResponse {
    uuid: string;
    email: string;
    userName: string;
    userRights: string;
    registrationDate: number;
    isEmailConfirmed: number;
}
/** POST /api/user/login - the `email` field also accepts a username. */
export interface LoginRequest {
    email: string;
    password: string;
}
export interface LoginResponse {
    token: string;
    refreshToken: string;
}
/** The login providers the server knows. */
export type OauthProviderId = "google";
/**
 * POST /api/user/oauth - signs in with the ID token the provider's SDK made on the
 * device, making the account when there is none; answers with a LoginResponse.
 */
export interface OauthLoginRequest {
    provider: OauthProviderId;
    idToken: string;
    appLanguage?: AppLanguage;
}
/**
 * POST /api/user/requestCode - sends a six-digit sign-in code to the email; answers
 * { sent: true }, or 429 with Retry-After when one was sent less than a minute ago.
 */
export interface RequestEmailCodeRequest {
    email: string;
    appLanguage?: AppLanguage;
}
export interface RequestEmailCodeResponse {
    sent: true;
}
/**
 * POST /api/user/codeLogin - signs in with the code sent to the email, making the
 * account on the first sign-in; answers with a LoginResponse, 401 for a wrong, old
 * or used code.
 */
export interface EmailCodeLoginRequest {
    email: string;
    code: string;
    appLanguage?: AppLanguage;
}
/** POST /api/user/refreshToken */
export interface RefreshTokenRequest {
    accessToken: string;
    refreshToken: string;
}
export interface RefreshTokenResponse {
    newAccessToken: string;
    refreshToken: string;
}
/** POST /api/user/edit - only the provided fields are updated. */
export interface EditUserRequest {
    uuid: string;
    password?: string;
    appLanguage?: AppLanguage;
    userTitle?: string;
    birthDate?: number;
    isProfilePublic?: ProfileVisibility;
    isDataPublic?: DataVisibility;
    friends?: string;
    blockedUsers?: string;
}
/** POST /api/user/requestPaswordReset */
export interface RequestPasswordResetRequest {
    email: string;
}
/** POST /api/user/confirmPasswordReset */
export interface ConfirmPasswordResetRequest {
    code: string;
    password: string;
}
//# sourceMappingURL=auth.d.ts.map