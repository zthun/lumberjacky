import type { Provider } from "@nestjs/common";
import { Module } from "@nestjs/common";

import { ZLoggerNest } from "./logger-nest.mjs";

/**
 * The injection token for the default Lumberjacky logger in a NestJS module.
 */
export const ZLoggerToken = Symbol();

const ZLoggerProvider: Provider = {
  provide: ZLoggerToken,
  useValue: new ZLoggerNest(),
};

/**
 * Provides the default logger under {@link ZLoggerToken} and also exports
 * {@link ZLoggerNest} for direct injection.
 *
 * @example
 *
 * ```ts
 * import { Module } from "@nestjs/common";
 * import { ZLoggerModule } from "@zthun/lumberjacky-nest";
 *
 * @Module({
 *   imports: [ZLoggerModule],
 * })
 * export class MyModule {}
 * ```
 */
@Module({
  providers: [ZLoggerProvider, ZLoggerNest],
  exports: [ZLoggerProvider, ZLoggerNest],
})
export class ZLoggerModule {}
