"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SYNC_ID_PATTERN = exports.SYNC_LIMITS = exports.SYNC_LOG_PARTS = void 0;
/** Which parts each log holds. */
exports.SYNC_LOG_PARTS = {
    records: ["tags", "passages", "trainModes", "settings"],
    history: ["history"],
};
exports.SYNC_LIMITS = {
    /** Changes in one ask, and records in one page of an answer. */
    changesPerCall: 200,
    /** One page of an answer, its records' JSON counted. */
    pageBytes: 128 * 1024,
    /** The whole body of an ask. */
    bodyBytes: 256 * 1024,
    /** One record's JSON: a passage holds its text, a whole long psalm fits. */
    recordBytes: 64 * 1024,
    /** One finished test's JSON. */
    historyRecordBytes: 8 * 1024,
    /** Records one account may keep in its `records` log, far above any real use. */
    recordsPerAccount: 50000,
    /** Tests one account may keep, about fifty years at fifteen a day. */
    historyPerAccount: 300000,
};
/**
 * Record ids and marks: letters, digits and `_ . : -`, at most 64. So the sum's sorted lines are
 * the same on every platform, as their order is that of plain ASCII.
 */
exports.SYNC_ID_PATTERN = /^[A-Za-z0-9_.:-]{1,64}$/;
//# sourceMappingURL=sync.js.map