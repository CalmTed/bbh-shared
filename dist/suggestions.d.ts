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