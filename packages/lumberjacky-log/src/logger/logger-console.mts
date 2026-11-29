import type { IZLogEntry } from "../log-entry/log-entry.mjs";
import { ZLogLevel } from "../log-entry/log-entry.mjs";
import type { IZLogger } from "./logger.mjs";

/**
 * Writes timestamped entries to a supplied console.
 */
export class ZLoggerConsole implements IZLogger {
  /** The marker inserted before a catastrophe message. */
  public static readonly FATAL = "!!FATAL!!";
  private _logFnMap: any;

  /**
   * Initializes a new instance of this object.
   *
   * @param _console -
   *        The console to log to.
   */
  public constructor(private _console: Console) {
    this._logFnMap = {
      [ZLogLevel.CATASTROPHE]: (msg: string) => _console.error(msg),
      [ZLogLevel.ERROR]: (msg: string) => _console.error(msg),
      [ZLogLevel.WARNING]: (msg: string) => _console.warn(msg),
    };
  }

  /**
   * Writes info entries with `console.log`, warnings with `console.warn`,
   * and errors and catastrophes with `console.error`.
   *
   * @param entry -
   *        The entry whose creation timestamp, severity, and message are used.
   */
  public log(entry: IZLogEntry): void {
    const fn =
      this._logFnMap[entry.level] || ((msg: string) => this._console.log(msg));

    const timestamp = `[${entry.created.toLocaleString()}]`;
    const payload =
      entry.level === ZLogLevel.CATASTROPHE
        ? `: ${ZLoggerConsole.FATAL} - ${entry.message}`
        : `: ${entry.message}`;
    fn(`${timestamp}${payload}`);
  }
}
