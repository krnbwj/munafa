export class MunafaError extends Error {
  constructor(message: string, readonly status?: number) {
    super(message);
    this.name = "MunafaError";
  }
}
