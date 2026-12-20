/**
 * GET /api/messages/getCurrent - Fedir's messages for home, written on the admin page: every
 * one that has not ended yet, also those that start later, so a phone that goes offline still
 * shows them from their start and none after their end, by its own clock.
 */
export type HomeMessageKind = "news" | "problem" | "maintenance";
export interface HomeMessageModel {
    /** Stays the same when the message is edited, so one the person closed stays closed. */
    id: string;
    kind: HomeMessageKind;
    /** Milliseconds since 1970 UTC: shown from `start`, and no longer from `end`. */
    start: number;
    end: number;
    /** Its text in each language of the interface; "" where it was not written, so the other shows. */
    en: string;
    uk: string;
}
export interface HomeMessagesResponse {
    /** The earliest start first. */
    messages: HomeMessageModel[];
}
//# sourceMappingURL=messages.d.ts.map