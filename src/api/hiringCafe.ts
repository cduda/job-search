import 'dotenv/config';

import { apiClient } from './api';
import { InternalAxiosRequestConfig } from 'axios';

export const HIRING_CAFE_SAVED_SEARCH_PATH = process.env.HC_SAVED_SEARCH_PATH ?? 'default-feed';
export const HIRING_CAFE_HOST = process.env.HC_HOST ?? 'https://default.host.com/api/';
// export const HIRING_CAFE_CURRENT_COOKIE =
// 	'_ga=GA1.1.754705698.1790782161; FCCDCF=%5Bnull%2Cnull%2Cnull%2Cnull%2Cnull%2Cnull%2C%5B%5B32%2C%22%5B%5C%22d07e574c-3c9b-407a-a3c4-49d33af4cba1%5C%22%2C%5B1791817651%2C152000000%5D%5D%22%5D%5D%5D; FCNEC=%5B%5B%22AKsRol-ovul550hrbmGQ_VoUvwBAYkIJWtnjqJ4ubrqHpd2vKJJUfj4YJRcRC_c6J14jaClkkRe7INFbylTfyXl9REdMU8inwvHOTkYp8hX7Kprf4uSCE4XVdI2qhJ2bFcxBepQuzJm2rrYUNX-HvWqlsLK4-g-ceA%3D%3D%22%5D%5D; hc_search_mode=agent; _gcl_au=1.1.423325430.1791985551.666415243.1795616509.1795616508.1590923349.1795616509.1795616508; geo_country=US; geo_lat=41.47592; geo_lng=-75.18212; geo_city=Hawley; geo_cell=41.25_-75.25; cf_clearance=CqZTm3Tx4MDpnsqa5WZsyQY0SSYR6NZuuatoeaawG9DKs5mGFop9dVywIKT_UqrURCdGmDUgnviqJR8JsXMQsf44MgXlLiORc1vEiz5cveauy68gFkfgjJfWiIjKIErw2KkU2RlJBK6Ideh-EhYwC36eyF1QS_vKDa1NTcSEmQqtQhDAw6P8nmw7Lrhn7s4Oeu3W1ZcWXHgRv_tgMglcQeDxInkRKeEoiJ9wm3OEzf2htlMdqQ4qhmNCU01JUdbdVxOOuGTlzUX3zs8-18sl61uyqbXHIhr5vTMkitqIzCsjV8W1Ng; __session=eyJhbGciOiJSUzI1NiIsImtpZCI6IjgxODA1ZTc2ZmQ1ZmEyZmQ5MWMyYmIzOWU0YjdlZjA1NDY5YmRkY2UiLCJ0eXAiOiJKV1QifQ.eyJuYW1lIjoiQ2hyaXMgRHVkYSIsInBpY3R1cmUiOiJodHRwczovL2xoMy5nb29nbGV1c2VyY29udGVudC5jb20vYS9BQ2c4b2NJM1FRUEpwNUdZS1BvbThJSWphNnBCNXN0NXoxRHVwTjJqNC0yQ3FNU3pvU2NoVUFEeElnPXM5Ni1jIiwiaXNzIjoiaHR0cHM6Ly9zZWN1cmV0b2tlbi5nb29nbGUuY29tL2hpcmluZ2NhZmUtZWM0ZDYiLCJhdWQiOiJoaXJpbmdjYWZlLWVjNGQ2IiwiYXV0aF90aW1lIjoxNzkxODE3Njc0LCJ1c2VyX2lkIjoiWWpsdmVBTDZ1VmZLSHQ2ZkxuSGVyYzlrcnFFMiIsInN1YiI6IllqbHZlQUw2dVZmS0h0NmZMbkhlcmM5a3JxRTIiLCJpYXQiOjE3OTYxMzg1NjMsImV4cCI6MTc5NjE0MjE2MywiZW1haWwiOiJkdWRhbWFuQGdtYWlsLmNvbSIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJmaXJlYmFzZSI6eyJpZGVudGl0aWVzIjp7Imdvb2dsZS5jb20iOlsiMTAwNjQxMDMzOTY3MTMwMTEzNTAwIl0sImVtYWlsIjpbImR1ZGFtYW5AZ21haWwuY29tIl19LCJzaWduX2luX3Byb3ZpZGVyIjoiZ29vZ2xlLmNvbSJ9fQ.GtOItqDIViC8ztyhsjTDU9Wpkp6EJ5rni3s_PdMznOT_gidOY5I66yOHNSCPXS45BYesFJIH61xmdrXsYhJTATtu34acTq1qmBoxFDh9NGIax1Qs0m1CRNqHxP_SaMP_qVEqGqgQv7VbSSB9LMnpVybmaKUMbJPv6ugJy87JCAvLis8G8UFchcnMH_xFVSqmrYUEiY3Y7qjKb7Xb7HtzqQIW9JReTIIn8G2fl5FpN2ybD-I4Kib65BnZ6LsDMvHKOD_XucYND7UVqWno3YQr1jPbyYTgAVnPW2uOhoDRZ7tom6uHcLh9dDtDEn25bTzt7jSLBqoCXr_T1dHdiNw5Ow; _ga_KJCD0N6Q7T=GS2.1.s1796139066$o41$g0$t1796139066$j60$l0$h0; ph_phc_JGTYtvrmh9S1TaiGImeAB7KKa6u8IB15ZHJJvXkwNbp_posthog=%7B%22%24device_id%22%3A%2201a0f2ef-3b80-7b25-8cf8-9a485070de58%22%2C%22distinct_id%22%3A%22YjlveAL6uVfKHt6fLnHerc9krqE2%22%2C%22%24sesid%22%3A%5B1796139067228%2C%2201a2323b-148d-7a44-94e7-009a1e9a32ba%22%2C1796139062413%5D%2C%22%24epp%22%3Atrue%2C%22%24initial_person_info%22%3A%7B%22r%22%3A%22%24direct%22%2C%22u%22%3A%22https%3A%2F%2Fhiringcafe.com%2Fviewjob%2Fpqb9coxsl4kt75co%3Futm_source%3Dchatgpt.com%22%7D%2C%22%24user_state%22%3A%22identified%22%7D';
export const HIRING_CAFE_CURRENT_COOKIE = process.env.HC_COOKIE_HEADER ?? 'COOKIE-HEADER';

// Not really sensitive data. Just IDs specific to only me and my saved searches.
// export const HIRING_CAFE_FEED: Map<number, HiringCafeFeedItem> = new Map([
// 	[1, { id: 'QBVqMSHOQKHSKFaRXDYiQ', name: 'Remote Software Engineering - Broad', enabled: true, testSearch: false }],
// 	[2, { id: 'eo5Y-JCxxlcfytL772JyL', name: 'Remote Backend & Integrations', enabled: true, testSearch: false }],
// 	[3, { id: 'ltld5uVdg9KPc4kyr561Q', name: 'Business applications & modernization', enabled: true, testSearch: false }],
// 	[4, { id: 'ZsuehqY3MEdjoVziVaHHQ', name: 'API / B2B Integration Engineering', enabled: true, testSearch: false }],
// 	[5, { id: 'Nf5od57ujHjZgDg2RBPQ4', name: 'IPaaS / Commerce Integrations', enabled: true, testSearch: false }],
// 	[
// 		6,
// 		{
// 			id: '069cedda-cdf0-47de-a093-0189e55fb53d',
// 			name: 'TEST - Backend Engineering, All Levels',
// 			enabled: true,
// 			testSearch: true,
// 		},
// 	],
// ]);

export const HIRING_CAFE_FEED: Map<number, HiringCafeFeedItem> = new Map(
	JSON.parse(process.env.HC_SAVED_SEARCHES ?? ''),
);

const client = apiClient;
client.interceptors.request.use((config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
	config.headers['Cookie'] = HIRING_CAFE_CURRENT_COOKIE;
	return config;
});

export const hiringCafeApiClient = client;

export interface HiringCafeFeedItem {
	id: string;
	name: string;
	enabled: boolean;
	testSearch: boolean;
}
