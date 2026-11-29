# NestJS Logger

Forward Lumberjacky entries to NestJS while keeping the shared logger interface
in application services. Import the module into the NestJS module that needs the
logger, then use the injection token in its providers.

## Exports

| Export                                 | Kind     | Description                                             |
| -------------------------------------- | -------- | ------------------------------------------------------- |
| [`ZLoggerModule`](./logger-module.mts) | Class    | Registers and exports the logger and its token.         |
| [`ZLoggerToken`](./logger-module.mts)  | Constant | Identifies the default logger for dependency injection. |
| [`ZLoggerNest`](./logger-nest.mts)     | Class    | Forwards the entry's message and context to NestJS.     |

The adapter maps `CATASTROPHE`, `ERROR`, `WARNING`, and `INFO` to `fatal`,
`error`, `warn`, and `log`, respectively.
