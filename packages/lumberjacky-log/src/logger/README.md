# Loggers

Use the shared logger interface to choose a destination at startup and supply it
to the code that writes logs. These implementations write to a console, fan out
to several destinations, supply a default context, or discard entries.

## Exports

| Export                                       | Kind      | Description                                           |
| -------------------------------------------- | --------- | ----------------------------------------------------- |
| [`IZLogger`](./logger.mts)                   | Interface | Defines the `log(entry)` method for a destination.    |
| [`ZLoggerComposite`](./logger-composite.mts) | Class     | Forwards each entry to child loggers in array order.  |
| [`ZLoggerConsole`](./logger-console.mts)     | Class     | Writes timestamped messages to a supplied console.    |
| [`ZLoggerContext`](./logger-context.mts)     | Class     | Supplies a default context before forwarding entries. |
| [`ZLoggerSilent`](./logger-silent.mts)       | Class     | Discards entries, which is useful in tests.           |

If a child of `ZLoggerComposite` throws, the error reaches the caller and the
remaining children are skipped. `ZLoggerContext` forwards a copy of the entry
and uses its default label when the original context is missing or empty.
