/**
 * API endpoint paths (relative to the API host), the single source of truth for
 * both the app's fetch layer (app: src/constants.ts `API_LINK`) and the server's
 * route table (server: src/routes.ts).
 */
export declare const API_ENDPOINTS: {
    readonly apiVersion: "api/version";
    readonly healthcheck: "api/healthcheck";
    readonly icon: "static/logo.png";
    readonly oauthLogin: "api/user/oauth";
    readonly requestEmailCode: "api/user/requestCode";
    readonly emailCodeLogin: "api/user/codeLogin";
    readonly refreshToken: "api/user/refreshToken";
    readonly logout: "api/user/logout";
    readonly getUserData: "api/user/get";
    readonly editUserData: "api/user/edit";
    readonly removeUser: "api/user/remove";
    readonly requestEmailConfirmation: "api/user/requestEmailConfirmation";
    readonly confirmEmail: "api/user/confirmEmail";
    readonly translationPassage: "api/translation/getPassage";
    readonly suggestionList: "api/suggestions/getList";
    readonly suggestionTexts: "api/suggestions/getTexts";
    readonly feedbackReport: "api/feedback/report";
    readonly homeMessages: "api/messages/getCurrent";
    readonly syncExchange: "api/sync/exchange";
    readonly statisticsAdd: "api/statistics/add";
};
/** Keys of {@link API_ENDPOINTS}. */
export type ApiEndpointName = keyof typeof API_ENDPOINTS;
/** Path value of any {@link API_ENDPOINTS} entry. */
export type ApiEndpointPath = (typeof API_ENDPOINTS)[ApiEndpointName];
//# sourceMappingURL=endpoints.d.ts.map