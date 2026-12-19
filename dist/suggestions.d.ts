/**
 * GET /api/suggestions/getList - the passages the app suggests, as last changed on
 * the server's admin page. The app ships a list of the same shape (without
 * `version`) for when the server does not answer.
 */
export interface SuggestionTopicModel {
    code: string;
    /** Its name in each language of the interface. */
    en: string;
    uk: string;
    /** The topic its passages have as `theme`, where it is not one of the first fifteen. */
    older?: string;
}
export interface SuggestedPassageModel {
    id: string;
    /** Its topic's code, always one of the first fifteen: installed apps refuse any other. */
    theme: string;
    /** Its topic's code where that is a newer one; it is read before `theme`. */
    topic?: string;
    /** In the KJV's numbering, with the book's English name: "John 3:16-18". */
    address: string;
    /** The ids of passages learned together with it. */
    with?: string[];
    /** By translation id, its address where it is numbered differently; null where it is missing. */
    in?: Record<string, string | null>;
}
export interface SuggestionListResponse {
    version: number;
    /** In the order they are shown; a list without them is refused by the app. */
    topics: SuggestionTopicModel[];
    passages: SuggestedPassageModel[];
    /** By the readers' language code, every id in the order it is suggested. */
    popular: Record<string, string[]>;
}
/**
 * GET /api/suggestions/getTexts?translationId=<id>&ids=<id>,<id>,... - the text of
 * some of the app's suggested passages in one translation, at most 40 ids a
 * request. An id the translation has no text for is left out of `texts`. A
 * translation without bundled suggestion texts (the ESV) answers 404.
 */
export interface SuggestionTextModel {
    text: string;
    /** The words the passage is remembered by: whole words of `text`, or null. */
    part: string | null;
}
export interface SuggestionTextsResponse {
    translationId: string;
    /** The translation's language code ("en", "uk", "ru"). */
    language: string;
    texts: Record<string, SuggestionTextModel>;
}
//# sourceMappingURL=suggestions.d.ts.map