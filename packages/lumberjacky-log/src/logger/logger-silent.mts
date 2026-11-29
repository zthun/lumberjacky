import { noop } from "lodash-es";

import type { IZLogEntry } from "../log-entry/log-entry.mjs";
import type { IZLogger } from "./logger.mjs";

/**
 * Discards log entries. Use it where logging output is unnecessary.
 */
export class ZLoggerSilent implements IZLogger {
  /**
   * Discards an entry.
   *
   * @param _ -
   *        The entry to discard.
   */
  public log: (_: IZLogEntry) => void = noop;
}
