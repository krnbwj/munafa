export type MunafaErrorCode =
  | "api_error"
  | "network_error"
  | "validation_error"
  | "timeout"
  | "unauthorized"
  | "rate_limited"
  | "unknown";

export class MunafaError extends Error {
  readonly code: MunafaErrorCode;
  readonly status?: number;
  readonly body?: string;
  readonly retryable: boolean;

  constructor(
    message: string,
    opts: {
      code?: MunafaErrorCode;
      status?: number;
      body?: string;
      retryable?: boolean;
      cause?: unknown;
    } = {},
  ) {
    super(message, opts.cause !== undefined ? { cause: opts.cause } : undefined);
    this.name = "MunafaError";
    this.code = opts.code ?? "unknown";
    this.status = opts.status;
    this.body = opts.body;
    this.retryable =
      opts.retryable ??
      (opts.status === 408 || opts.status === 429 || (opts.status !== undefined && opts.status >= 500));
  }

  static fromResponse(status: number, body: string): MunafaError {
    const code: MunafaErrorCode =
      status === 401 || status === 403
        ? "unauthorized"
        : status === 429
          ? "rate_limited"
          : status === 408
            ? "timeout"
            : status >= 400 && status < 500
              ? "validation_error"
              : "api_error";
    return new MunafaError(`Munafa API ${status}: ${body || "(empty body)"}`, {
      code,
      status,
      body,
      retryable: status === 408 || status === 429 || status >= 500,
    });
  }
}

export function isMunafaError(err: unknown): err is MunafaError {
  return err instanceof MunafaError;
}
