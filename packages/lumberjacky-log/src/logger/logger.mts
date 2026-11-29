import type { IZLogEntry } from "../log-entry/log-entry.mjs";

/**
 * A destination for log entries. Implement this interface to add a destination.
 */
export interface IZLogger {
  /**
   * Passes an entry to the destination.
   *
   * @param entry -
   *        The log entry.
   */
  log(entry: IZLogEntry): void;
}
