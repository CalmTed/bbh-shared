"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.API_ENDPOINTS = void 0;
/**
 * API endpoint paths (relative to the API host), the single source of truth for
 * both the app's fetch layer (app: src/constants.ts `API_LINK`) and the server's
 * route table (server: src/routes.ts).
 */
exports.API_ENDPOINTS = {
    apiVersion: "api/version",
    healthcheck: "api/healthcheck",
    icon: "static/logo.png",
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
    translationPassage: "api/translation/getPassage",
    suggestionList: "api/suggestions/getList",
    suggestionTexts: "api/suggestions/getTexts",
    feedbackReport: "api/feedback/report",
    homeMessages: "api/messages/getCurrent",
    syncExchange: "api/sync/exchange",
    statisticsAdd: "api/statistics/add"
};
//# sourceMappingURL=endpoints.js.map