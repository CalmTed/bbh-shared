"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.API_ENDPOINTS = void 0;
/**
 * API endpoint paths (relative to the API host), the single source of truth for
 * both the app's fetch layer (app: src/constants.ts `API_LINK`) and the server's
 * route table (server: src/routes.ts).
 *
 * Paths intentionally mirror the server's real routes, including its existing
 * spelling ("requestPaswordReset") - the string must match what the server serves.
 */
exports.API_ENDPOINTS = {
    apiVersion: "api/version",
    healthcheck: "api/healthcheck",
    icon: "static/logo.png",
    createUser: "api/user/create",
    login: "api/user/login",
    oauthLogin: "api/user/oauth",
    requestEmailCode: "api/user/requestCode",
    emailCodeLogin: "api/user/codeLogin",
    refreshToken: "api/user/refreshToken",
    logout: "api/user/logout",
    getUserData: "api/user/get",
    editUserData: "api/user/edit",
    removeUser: "api/user/remove",
    requestEmailConfirmation: "api/user/requestEmailConfirmation",
    confirmEmail: "api/user/confirmEmail",
    requestPasswordReset: "api/user/requestPaswordReset",
    confirmPasswordReset: "api/user/confirmPasswordReset",
    translationPassage: "api/translation/getPassage",
    suggestionList: "api/suggestions/getList",
    suggestionTexts: "api/suggestions/getTexts",
    feedbackReport: "api/feedback/report"
};
//# sourceMappingURL=endpoints.js.map