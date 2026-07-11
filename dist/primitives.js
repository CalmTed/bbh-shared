"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.TESTLEVEL = exports.PASSAGELEVEL = void 0;
/** Passage difficulty level the user selects and can reach. */
var PASSAGELEVEL;
(function (PASSAGELEVEL) {
    PASSAGELEVEL[PASSAGELEVEL["l1"] = 1] = "l1";
    PASSAGELEVEL[PASSAGELEVEL["l2"] = 2] = "l2";
    PASSAGELEVEL[PASSAGELEVEL["l3"] = 3] = "l3";
    PASSAGELEVEL[PASSAGELEVEL["l4"] = 4] = "l4";
    PASSAGELEVEL[PASSAGELEVEL["l5"] = 5] = "l5";
})(PASSAGELEVEL || (exports.PASSAGELEVEL = PASSAGELEVEL = {}));
/** Internal test-generation level (derived from a PASSAGELEVEL during training). */
var TESTLEVEL;
(function (TESTLEVEL) {
    TESTLEVEL[TESTLEVEL["l10"] = 10] = "l10";
    TESTLEVEL[TESTLEVEL["l11"] = 11] = "l11";
    TESTLEVEL[TESTLEVEL["l20"] = 20] = "l20";
    TESTLEVEL[TESTLEVEL["l21"] = 21] = "l21";
    TESTLEVEL[TESTLEVEL["l30"] = 30] = "l30";
    TESTLEVEL[TESTLEVEL["l40"] = 40] = "l40";
    TESTLEVEL[TESTLEVEL["l50"] = 50] = "l50";
})(TESTLEVEL || (exports.TESTLEVEL = TESTLEVEL = {}));
//# sourceMappingURL=primitives.js.map