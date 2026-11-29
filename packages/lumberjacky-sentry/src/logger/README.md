# Sentry Logger

Send Lumberjacky entries to Sentry as events. Pass your configured Sentry client
to the adapter and call its `log` method with a Lumberjacky entry.

## Exports

| Export                                 | Kind  | Description                                         |
| -------------------------------------- | ----- | --------------------------------------------------- |
| [`ZLoggerSentry`](./logger-sentry.mts) | Class | Captures events through the supplied Sentry client. |

The adapter passes the message, mapped severity, and `extra.context` to
`captureEvent`. It maps `CATASTROPHE`, `ERROR`, `WARNING`, and `INFO` to
`fatal`, `error`, `warning`, and `info`, respectively. Sentry assigns the event
timestamp.
