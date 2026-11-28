export interface PaginationMeta {
  limit: number;
  page: number;
  total: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface ApiErrorResponse {
  error: string;
}

export interface ListQueryParams {
  limit?: number;
  order?: "asc" | "desc";
  page?: number;
  sortBy?: string;
}
