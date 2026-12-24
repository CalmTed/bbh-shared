/**
 * API endpoint paths (relative to the API host), the single source of truth for
 * both the app's fetch layer (app: src/constants.ts `API_LINK`) and the server's
 * route table (server: src/routes.ts).
 */
export const API_ENDPOINTS = {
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
} as const;

/** Keys of {@link API_ENDPOINTS}. */
export type ApiEndpointName = keyof typeof API_ENDPOINTS;

/** Path value of any {@link API_ENDPOINTS} entry. */
export type ApiEndpointPath = (typeof API_ENDPOINTS)[ApiEndpointName];
