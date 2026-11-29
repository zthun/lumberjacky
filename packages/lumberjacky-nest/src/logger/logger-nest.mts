import { Injectable, Logger } from "@nestjs/common";
import type { IZLogEntry, IZLogger } from "@zthun/lumberjacky-log";
import { ZLogLevel } from "@zthun/lumberjacky-log";

/**
 * Adapts Lumberjacky entries to the NestJS logger.
 *
 * Use {@link ZLoggerModule} to inject this logger. Wrap it with
 * {@link @zthun/lumberjacky-log!ZLoggerContext} to supply a default context.
 *
 *
 * @example
 *
 * ```ts
 * import { Inject, Injectable } from "@nestjs/common";
 * import type { IZLogger } from "@zthun/lumberjacky-log";
 * import { ZLoggerContext } from "@zthun/lumberjacky-log";
 * import { ZLoggerToken } from "@zthun/lumberjacky-nest";
 *
 * @Injectable()
 * export class MyService {
 *   private readonly logger: IZLogger;
 *
 *   constructor(@Inject(ZLoggerToken) logger: IZLogger) {
 *     this.logger = new ZLoggerContext("MyService", logger);
 *   }
 * }
 * ```
 */
@Injectable()
export class ZLoggerNest implements IZLogger {
  private _logger = new Logger();

  private _levelMap: Record<ZLogLevel, (l: Logger, entry: IZLogEntry) => void> =
    {
      [ZLogLevel.CATASTROPHE]: (l, e) => l.fatal(e.message, e.context),
      [ZLogLevel.ERROR]: (l, e) => l.error(e.message, e.context),
      [ZLogLevel.INFO]: (l, e) => l.log(e.message, e.context),
      [ZLogLevel.WARNING]: (l, e) => l.warn(e.message, e.context),
    };

  /**
   * Forwards the message and context to the NestJS method for the severity.
   *
   * @param entry -
   *        The entry to forward.
   */
  public log(entry: IZLogEntry): void {
    this._levelMap[entry.level](this._logger, entry);
  }
}
