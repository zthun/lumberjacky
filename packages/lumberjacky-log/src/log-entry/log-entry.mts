/**
 * Severity of a log entry, from most to least severe.
 */
export enum ZLogLevel {
  /**
   * A fatal condition that requires immediate attention.
   */
  CATASTROPHE = 0,

  /**
   * An operation failed.
   */
  ERROR = 1,

  /**
   * A potential problem that may need attention.
   */
  WARNING = 2,

  /**
   * Informational output, such as a status update.
   */
  INFO = 3,
}

/**
 * Represents a log entry.
 */
export interface IZLogEntry {
  /**
   * An optional label for the component that produced the entry.
   */
  context?: string;

  /**
   * The severity of the entry.
   */
  level: ZLogLevel;

  /**
   * When the entry was created, as a Date or a string.
   */
  created: Date | string;

  /**
   * The log message.
   */
  message: string;
}

/**
 * Builds log entries with chainable setters.
 */
export class ZLogEntryBuilder {
  private _entry: IZLogEntry;

  /**
   * Initializes a new instance of this object.
   *
   * The initial entry has ERROR severity, an empty message, and the current
   * time as an ISO string.
   */
  public constructor() {
    this._entry = {
      level: ZLogLevel.ERROR,
      message: "",
      created: new Date().toJSON(),
    };
  }

  /**
   * Sets the log level.
   *
   * @param level -
   *        The severity of the entry.
   *
   * @returns
   *        This builder for chaining.
   */
  public level(level: ZLogLevel) {
    this._entry.level = level;
    return this;
  }

  /**
   * Sets the severity to CATASTROPHE.
   *
   * @returns
   *        This builder for chaining.
   */
  public catastrophe = this.level.bind(this, ZLogLevel.CATASTROPHE);

  /**
   * Sets the severity to ERROR.
   *
   * @returns
   *        This builder for chaining.
   */
  public error = this.level.bind(this, ZLogLevel.ERROR);

  /**
   * Sets the severity to WARNING.
   *
   * @returns
   *        This builder for chaining.
   */
  public warning = this.level.bind(this, ZLogLevel.WARNING);

  /**
   * Sets the severity to INFO.
   *
   * @returns
   *        This builder for chaining.
   */
  public info = this.level.bind(this, ZLogLevel.INFO);

  /**
   * Sets the context of the entry.
   *
   * @param ctx -
   *        The context label, or undefined to clear it.
   *
   * @returns
   *        This builder for chaining.
   */
  public context(ctx: string | undefined): this {
    this._entry.context = ctx;
    return this;
  }

  /**
   * Sets the message.
   *
   * @param msg -
   *        The message to log.
   *
   * @returns
   *        This builder for chaining.
   */
  public message(msg: string): this {
    this._entry.message = msg;
    return this;
  }

  /**
   * Replaces the current entry with a structured clone of another entry.
   *
   * @param other -
   *        The entry to copy.
   *
   * @returns
   *        This builder for chaining.
   */
  public copy(other: IZLogEntry): this {
    this._entry = structuredClone(other);
    return this;
  }

  /**
   * Returns a shallow copy of the current entry.
   *
   * @returns
   *        The built log entry.
   */
  public build(): IZLogEntry {
    return { ...this._entry };
  }
}
