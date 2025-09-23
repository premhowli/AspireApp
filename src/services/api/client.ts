import { appConfig } from '@/src/core/config/app-config';
import axios, {
  AxiosError,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
  isCancel
} from 'axios';
import { apiLogger } from '../../shared/utils/logger';

interface ApiErrorResponse {
  message: string;
  code?: string | number;
  error?: string;
}

export class ApiError extends Error {
  public status?: number;
  public code?: string;
  public response?: ApiErrorResponse;
  public isNetworkError: boolean;
  constructor(
    message: string,
    status?: number,
    code?: string,
    response?: ApiErrorResponse,
    isNetworkError: boolean = false
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.response = response;
    this.isNetworkError = isNetworkError;
  }
}

type RequestData = Record<string, unknown> | FormData | string | null | undefined;

// ApiErrorResponse moved above for type reuse

interface ApiConfig {
  baseURL: string;
  timeout: number;
}

const getApiConfig = (): ApiConfig => ({
  baseURL: __DEV__ ? appConfig.api.baseURL : 'https://your-production-api.com/api',
  timeout: 10000,
});

const config = getApiConfig();

const axiosInstance = axios.create({
  baseURL: config.baseURL,
  timeout: config.timeout,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  transformRequest: [(data: RequestData) => {
    if (data instanceof FormData) return data;
    return JSON.stringify(data);
  }],
  transformResponse: [(data: string) => {
    try { return JSON.parse(data); } catch { return data; }
  }],
});

interface ExtendedAxiosRequestConfig extends InternalAxiosRequestConfig {
  metadata?: { requestId: string; startTime: number; };
}

axiosInstance.interceptors.request.use(
  (config: ExtendedAxiosRequestConfig) => {
    const requestId = Math.random().toString(36).substr(2, 9);
    config.metadata = { requestId, startTime: Date.now() };
    apiLogger.info(`${config.method?.toUpperCase()} ${config.url}`, { requestId, data: config.data });
    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    const cfg = response.config as ExtendedAxiosRequestConfig;
    const duration = Date.now() - (cfg.metadata?.startTime || 0);
    const requestId = cfg.metadata?.requestId;
    apiLogger.info(`${response.status} ${response.statusText} (${duration}ms)`, { requestId, data: response.data });
    return response;
  },
  async (error: AxiosError) => {
    const errorData = error.response?.data as ApiErrorResponse | undefined;
    const isNetworkError = !error.response;
    const apiError = new ApiError(
      errorData?.message || errorData?.error || error.message || 'Network request failed',
      error.response?.status,
      errorData?.code?.toString() || error.code,
      error.response?.data,
      isNetworkError
    );
    throw apiError;
  }
);

export async function http<T>(url: string, options?: AxiosRequestConfig & { requestId?: string; cancelPrevious?: boolean; }): Promise<T> {
  const axiosOptions = { ...(options || {}) } as AxiosRequestConfig;
  try {
    const response = await axiosInstance.request<T>({ url, ...axiosOptions });
    return response.data;
  } catch (error) {
    if (isCancel(error)) {
      apiLogger.info('Request cancelled', { url });
      throw new ApiError('Request was cancelled', undefined, 'CANCELLED', undefined, false);
    }
    throw error;
  }
}

export const api = {
  get: <T>(url: string, cfg?: AxiosRequestConfig & { requestId?: string; cancelPrevious?: boolean }) => http<T>(url, { method: 'GET', ...cfg }),
  post: <T>(url: string, data?: RequestData, cfg?: AxiosRequestConfig & { requestId?: string; cancelPrevious?: boolean }) => http<T>(url, { method: 'POST', data, ...cfg }),
  put:  <T>(url: string, data?: RequestData, cfg?: AxiosRequestConfig & { requestId?: string; cancelPrevious?: boolean }) => http<T>(url, { method: 'PUT', data, ...cfg }),
  patch:<T>(url: string, data?: RequestData, cfg?: AxiosRequestConfig & { requestId?: string; cancelPrevious?: boolean }) => http<T>(url, { method: 'PATCH', data, ...cfg }),
  delete:<T>(url: string, cfg?: AxiosRequestConfig & { requestId?: string; cancelPrevious?: boolean }) => http<T>(url, { method: 'DELETE', ...cfg }),
};

export type { ApiConfig };
export const getConfig = () => ({ ...config });