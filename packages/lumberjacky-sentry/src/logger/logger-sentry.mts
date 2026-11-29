import type { Client, SeverityLevel } from "@sentry/core";
import type { IZLogEntry, IZLogger } from "@zthun/lumberjacky-log";
import { ZLogLevel } from "@zthun/lumberjacky-log";

/**
 * Captures Lumberjacky entries as Sentry events.
 */
export class ZLoggerSentry implements IZLogger {
  private static readonly SeverityMap: Record<ZLogLevel, SeverityLevel> =
    Object.freeze({
      [ZLogLevel.CATASTROPHE]: "fatal",
      [ZLogLevel.ERROR]: "error",
      [ZLogLevel.WARNING]: "warning",
      [ZLogLevel.INFO]: "info",
    });

  /**
   * Initializes a new instance of this object.
   *
   * @param _client -
   *        The configured Sentry client that receives events.
   */
  public constructor(private _client: Client) {}

  /**
   * Captures an event with the message, mapped severity, and context in
   * `extra.context`. Sentry assigns the event timestamp.
   *
   * @param entry -
   *        The entry to capture.
   */
  public log(entry: IZLogEntry): void {
    this._client.captureEvent({
      message: entry.message,
      level: ZLoggerSentry.SeverityMap[entry.level],
      extra: {
        context: entry.context,
      },
    });
  }
}
