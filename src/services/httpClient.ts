export type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE';

export interface HttpRequest<TBody = unknown> {
  body?: TBody;
  headers?: Record<string, string>;
  method: HttpMethod;
  path: string;
}

export interface HttpResponse<TData> {
  data: TData;
  status: number;
}

export interface HttpClient {
  request<TData, TBody = unknown>(request: HttpRequest<TBody>): Promise<HttpResponse<TData>>;
}
