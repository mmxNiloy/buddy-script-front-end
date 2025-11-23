export interface PaginationMetadata {
  page: number;
  limit: number;
  dataCount: number;
  totalCount: number;
  pageCount: number;
  hasNext: boolean;
  hasPrevious: boolean;
  next: number;
  previous: number;
  first: number;
  last: number;
}

export interface ApiSuccess<T = unknown> {
  ok: true;
  status: number;
  timestamp: number;
  message: string;
  payload: T;
  path: string;
  paginationMetadata?: PaginationMetadata;
}

export interface ApiError {
  ok: false;
  status: number;
  timestamp: number;
  message: string;
  path: string;
}

export type ApiResponse<T = unknown> = ApiSuccess<T> | ApiError;
