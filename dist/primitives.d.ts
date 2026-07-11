/**
 * Primitive value types duplicated verbatim between the app and the API today.
 *
 * Sources being unified:
 *   - app:    src/models.ts (`AddressType`), src/constants.ts (`PASSAGELEVEL`, `TESTLEVEL`)
 *   - server: src/models.ts (`AppAddressType`), src/constants.ts (`PASSAGELEVEL`, `TESTLEVEL`)
 *
 * Note: the server's `AppAddressType` currently declares `endChapterNum`/`endVerseNum`
 * as non-null `number`; the app (the source of truth for learning data,
 * ARCHITECTURE §3.2) allows `null` for single-verse / single-chapter references.
 * This shared type keeps the app's nullable shape.
 */
/** A Bible passage address. End fields are `null` for single-verse/single-chapter refs. */
export interface AddressType {
    bookIndex: number;
    startChapterNum: number;
    startVerseNum: number;
    endChapterNum: number | null;
    endVerseNum: number | null;
}
/** Passage difficulty level the user selects and can reach. */
export declare enum PASSAGELEVEL {
    l1 = 1,
    l2 = 2,
    l3 = 3,
    l4 = 4,
    l5 = 5
}
/** Internal test-generation level (derived from a PASSAGELEVEL during training). */
export declare enum TESTLEVEL {
    l10 = 10,
    l11 = 11,
    l20 = 20,
    l21 = 21,
    l30 = 30,
    l40 = 40,
    l50 = 50
}
//# sourceMappingURL=primitives.d.ts.map