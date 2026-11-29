import type { IZLogEntry } from "../log-entry/log-entry.mjs";
import type { IZLogger } from "./logger.mjs";

/**
 * Forwards entries to multiple loggers in array order.
 */
export class ZLoggerComposite implements IZLogger {
  /**
   * Initializes a new instance of this object.
   *
   * @param _children -
   *        The child loggers, in the order they should receive each entry.
   */
  public constructor(private readonly _children: IZLogger[]) {}

  /**
   * Forwards the entry to each child logger in order.
   *
   * @param entry -
   *        The entry to forward.
   * @throws
   *        Propagates a child's error and skips the remaining children.
   */
  public log(entry: IZLogEntry): void {
    this._children.forEach((logger) => logger.log(entry));
  }
}
