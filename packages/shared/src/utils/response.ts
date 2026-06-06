export interface ApiResponseOptions<T = unknown> {
  statusCode: number;
  message: string;
  data?: T;
  meta?: Record<string, unknown>;
  errors?: unknown[];
}

export class ApiResponse<T = unknown> {
  public readonly success: boolean;
  public readonly statusCode: number;
  public readonly message: string;
  public readonly timestamp: string;
  public readonly data?: T;
  public readonly meta?: Record<string, unknown>;
  public readonly errors?: unknown[];

  constructor(options: ApiResponseOptions<T>) {
    this.success = options.statusCode >= 200 && options.statusCode < 300;
    this.statusCode = options.statusCode;
    this.message = options.message;
    this.timestamp = new Date().toISOString();
    this.data = options.data;
    this.meta = options.meta;
    this.errors = options.errors;
  }

  static success<T>(data: T, message = 'Success', statusCode = 200, meta?: Record<string, unknown>) {
    return new ApiResponse<T>({ statusCode, message, data, meta });
  }

  static error(message: string, statusCode = 500, errors?: unknown[]) {
    return new ApiResponse<null>({ statusCode, message, errors });
  }
}
