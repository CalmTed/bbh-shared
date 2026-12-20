/**
 * POST /api/sync/exchange - one call over two numbered logs of the signed-in account.
 *
 * The server keeps two logs: `records` (tags, passages, train modes, settings) and `history`.
 * Every change it takes gets the next number of its log; a record keeps only its latest change.
 * A phone remembers up to which number it has seen each log and how every record was then.
 */
import type { AddressType } from "./primitives";
export type SyncLog = "records" | "history";
export type SyncRecordPart = "tags" | "passages" | "trainModes" | "settings";
export type SyncPart = SyncRecordPart | "history";
/** Which parts each log holds. */
export declare const SYNC_LOG_PARTS: Record<SyncLog, readonly SyncPart[]>;
export declare const SYNC_LIMITS: {
    /** Changes in one ask, and records in one page of an answer. */
    readonly changesPerCall: 200;
    /** One page of an answer, its records' JSON counted. */
    readonly pageBytes: number;
    /** The whole body of an ask. */
    readonly bodyBytes: number;
    /** One record's JSON: a passage holds its text, a whole long psalm fits. */
    readonly recordBytes: number;
    /** One finished test's JSON. */
    readonly historyRecordBytes: number;
    /** Records one account may keep in its `records` log, far above any real use. */
    readonly recordsPerAccount: 50000;
    /** Tests one account may keep, about fifty years at fifteen a day. */
    readonly historyPerAccount: 300000;
};
/**
 * Record ids and marks: letters, digits and `_ . : -`, at most 64. So the sum's sorted lines are
 * the same on every platform, as their order is that of plain ASCII.
 */
export declare const SYNC_ID_PATTERN: RegExp;
/**
 * The sum of a log: the SHA-256, as 64 lowercase hex digits, of its lines joined by "\n" with no
 * line end after the last, sorted in ASCII order. A line of `records` is "part\tid\tmark"; a line
 * of `history` is the id alone. An empty log's sum is that of the empty text.
 */
export type SyncSum = string;
/** A deletion: empty while the record lives; `into` names the record it was joined into. */
export type SyncGone = null | {
    at: number;
    into?: string;
};
/** Fields every record of the records log has. A field a newer app adds is kept and passed on. */
export interface SyncRecordBase {
    id: string;
    updatedAt: number;
    gone: SyncGone;
    [field: string]: unknown;
}
export interface SyncTag extends SyncRecordBase {
    name: string;
}
export interface SyncPassage extends SyncRecordBase {
    createdAt: number;
    /** A deleted passage keeps its address for the stats; its text leaves the account. */
    words: {
        translationId: string | null;
        address: AddressType;
        text?: string;
    };
    tagIds: string[];
    levels: {
        level: number;
        maxLevel: number;
        levelUpAvailable: boolean;
        /** When each level was reached, by its number. */
        reachedAt: Record<string, number>;
    };
    repeat: {
        everyDays: number | null;
        reminderOn: boolean;
    };
}
export interface SyncTrainMode extends SyncRecordBase {
    name: string;
}
/** One setting: `id` is its name. */
export interface SyncSetting extends SyncRecordBase {
    value: unknown;
}
/** A finished test with its errors: never changed, only added. */
export interface SyncTest {
    id: string;
    createdAt: number;
    passageId: string;
    [field: string]: unknown;
}
export type SyncRecord = SyncTag | SyncPassage | SyncTrainMode | SyncSetting | SyncTest;
/** A change a phone sends. `mark` is a random id made when it is sent. */
export interface SyncChange {
    part: SyncPart;
    mark: string;
    record: SyncRecord;
}
export interface SyncAsk {
    log: SyncLog;
    /** The last number of this log the phone has seen; 0 at first. */
    after: number;
    /** The sum of the phone's synced copies; the server compares it before it takes anything. */
    sum?: SyncSum;
    changes: SyncChange[];
}
/** A change as the server numbered it. */
export interface SyncNumberedChange extends SyncChange {
    number: number;
}
/** Nothing was newer than `after`: every change went in, numbered in its order, up to `upTo`. */
export interface SyncTaken {
    result: "taken";
    upTo: number;
}
/**
 * Something was newer, so nothing was taken: a page of it, up to `upTo`, and `left` more after
 * it. The last page (`left` 0) carries the server's sum, compared by the phone before it puts
 * any record in.
 */
export interface SyncNewer {
    result: "newer";
    upTo: number;
    left: number;
    changes: SyncNumberedChange[];
    sum?: SyncSum;
}
/** The phone and the server know different things: forget the number and the copies, ask from 0. */
export interface SyncStartOver {
    result: "start-over";
}
export type SyncAnswer = SyncTaken | SyncNewer | SyncStartOver;
//# sourceMappingURL=sync.d.ts.map