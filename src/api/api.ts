import axios, { AxiosInstance } from "axios";

import { CONFIG } from "./config";

const client: AxiosInstance = axios.create({
  baseURL: CONFIG.HIRING_CAFE_HOST,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
  },
});

export const apiClient = client;

// export function createApiClient(
//   url: string = CONFIG.HIRING_CAFE_HOST,
//   headers: Record<string, string> = {
//     "Content-Type": "application/json; charset=utf-8",
//   }
// ): AxiosInstance {
//   return axios.create({
//     baseURL: url,
//     headers: {
//       "Content-Type": "application/json; charset=utf-8",
//     },
//   });
// }
