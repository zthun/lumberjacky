import type { IZLogEntry } from "../log-entry/log-entry.mjs";
import { ZLogEntryBuilder } from "../log-entry/log-entry.mjs";
import type { IZLogger } from "./logger.mjs";

/**
 * Supplies a default context before forwarding an entry to another logger.
 */
export class ZLoggerContext implements IZLogger {
  /**
   * Initializes a new instance of this object.
   *
   * @param _context -
   *        The default label for an entry with a missing or empty context.
   * @param _forward -
   *        The logger that receives entries with the resolved context.
   */
  public constructor(
    private _context: string,
    private _forward: IZLogger,
  ) {}

  /**
   * Forwards a copy with the default context when the entry has no context
   * or an empty context.
   *
   * @param entry -
   *        The entry to copy and forward.
   */
  public log(entry: IZLogEntry): void {
    const clone = new ZLogEntryBuilder()
      .copy(entry)
      .context(entry.context || this._context)
      .build();
    return this._forward.log(clone);
  }
}
