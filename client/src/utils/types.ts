export type WithPaginationResponse<T> = {
  data: T[];
  pagination: {
    limit: number;
    after: string;
    before: string;
    hasPreviousPage: boolean;
    hasNextPage: boolean;
  };
};

export type WithPaginationParams<T extends object = object> = {
  before?: string;
  after?: string;
  limit?: number;
} & T;
