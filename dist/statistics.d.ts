/**
 * POST /api/statistics/add - what a phone that turned on anonymous statistics did on the days that
 * are over, added to those days' totals. No account, no id, no passage. Answers `{}`. A phone sends
 * a day at most once, and none while it syncs, as the account's tests are counted then.
 */
export interface StatisticsDay {
    /** YYYY-MM-DD, a UTC day, at most 31 days ago. */
    day: string;
    /** Tests finished on the day; a day without one is not sent. */
    tests: number;
    /** Trainings with a test on the day. */
    trainings: number;
    /** Passages that reached on the day the level their person's target lets them rise to. */
    reached: number;
}
export interface StatisticsAsk {
    /** Each day once. */
    days: StatisticsDay[];
}
//# sourceMappingURL=statistics.d.ts.map