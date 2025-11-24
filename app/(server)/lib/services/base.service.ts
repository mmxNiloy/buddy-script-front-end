import { ApiResponse, ApiSuccess } from "../types";

export default class BaseService {
  private readonly baseUrl: string;
  constructor() {
    const baseUrl = process.env.API_BASE_URL;
    if (baseUrl === undefined) {
      throw new Error("API_BASE_URL is undefined");
    }

    this.baseUrl = baseUrl;
  }

  async request<T>({
    endpoint,
    version = "v1",
    params,
    options,
  }: {
    endpoint: string;
    params?: URLSearchParams;
    version?: string;
    options?: RequestInit;
  }): Promise<ApiResponse<T>> {
    // Build URL
    let url: string = [this.baseUrl, version, endpoint]
      .filter(Boolean)
      .join("/");

    // Apply query parameters
    url = url.concat(`?${new URLSearchParams(params).toString()}`);

    try {
      const res = await fetch(url, options);
      if (res.status === 204) {
        return {
          ok: true,
          status: 204,
          timestamp: Date.now(),
          message: "Item Deleted",
          payload: null as T,
          path: endpoint,
        } satisfies ApiResponse<T>;
      }

      if (!res.ok) {
        throw new Error(`Failed to complete the request. ${res.statusText}`);
      }

      const data = (await res.json()) as T;
      const apiResponse: ApiSuccess<T> = {
        ok: true,
        status: res.status,
        timestamp: Date.now(),
        message: res.statusText,
        payload: data,
        path: endpoint,
      };
      return apiResponse;
    } catch (ex) {
      let message =
        "Failed to complete the request. An unknown error encountered while processing the request.";
      if (ex instanceof Error) {
        message = ex.message;
      }
      return {
        ok: false,
        status: 500,
        timestamp: Date.now(),
        message,
        path: endpoint,
      } satisfies ApiResponse;
    }
  }
}
