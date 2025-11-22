export class ActionResponseFactory<T = unknown> {
  private data: T | undefined;
  private ok: boolean;
  private message: string;

  constructor(ok: boolean, message: string, data?: T) {
    this.data = data;
    this.ok = ok;
    this.message = message;
  }

  withData(data: T) {
    this.data = data;
    return this;
  }

  withMessage(message: string) {
    this.message = message;
    return this;
  }

  withOkStatus(ok: boolean) {
    this.ok = ok;
    return this;
  }

  build() {
    return {
      data: this.data,
      ok: this.ok,
      message: this.message,
    };
  }

  static ok<T = unknown>({ data, message }: { data?: T; message?: string }) {
    return new ActionResponseFactory(
      true,
      message ?? "Request was successful",
      data
    ).build();
  }

  static error(message: string) {
    return new ActionResponseFactory(false, message).build();
  }
}
