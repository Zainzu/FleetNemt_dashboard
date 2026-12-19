export interface ApiSuccess<T> {
  success: true;
  message?: string;
  data: T;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiPaginated<T> extends ApiSuccess<T[]> {
  meta: PaginationMeta;
}

export interface ApiError {
  success: false;
  statusCode: number;
  message: string | string[];
  errorCode?: string; // machine-readable, e.g. "EMAIL_NOT_VERIFIED"
}
