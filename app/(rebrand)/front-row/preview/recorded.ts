/** The same screen with and without the recording add on: ?recorded=1. */
export type Search = Promise<Record<string, string | string[] | undefined>>
export const isRecorded = async (q: Search) => (await q).recorded === '1'
