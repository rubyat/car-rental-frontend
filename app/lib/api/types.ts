/**
 * Shared API shapes (pagination, metadata). Domain-specific types live under each domain folder.
 */
export type PageQuery = {
  page?: number;
  pageSize?: number;
};

export type PaginatedResult<T> = {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
};
