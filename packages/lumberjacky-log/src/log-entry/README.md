# Log Entries

Build a log entry once and pass it to any Lumberjacky logger. An entry carries a
message, a severity, a creation timestamp, and an optional context label.

## Exports

| Export                                | Kind      | Description                                            |
| ------------------------------------- | --------- | ------------------------------------------------------ |
| [`IZLogEntry`](./log-entry.mts)       | Interface | Defines the fields shared by Lumberjacky loggers.      |
| [`ZLogLevel`](./log-entry.mts)        | Enum      | Defines `CATASTROPHE`, `ERROR`, `WARNING`, and `INFO`. |
| [`ZLogEntryBuilder`](./log-entry.mts) | Class     | Creates log entries with chainable setters.            |

The builder starts with an empty message, `ERROR` severity, and the current time
as an ISO string. Use `copy(entry)` to initialize it from an existing entry,
then call `build()` to get a shallow copy of the current entry.
