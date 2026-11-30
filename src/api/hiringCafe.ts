import { apiClient } from './api';
import { InternalAxiosRequestConfig } from 'axios';

export const HIRING_CAFE_SAVED_SEARCH_PATH = 'saved-search-feed';
export const HIRING_CAFE_HOST = 'https://hiringcafe.com/api/';

export const HIRING_CAFE_CURRENT_COOKIE =
	'_ga=GA1.1.754705698.1790782161; FCCDCF=%5Bnull%2Cnull%2Cnull%2Cnull%2Cnull%2Cnull%2C%5B%5B32%2C%22%5B%5C%22d07e574c-3c9b-407a-a3c4-49d33af4cba1%5C%22%2C%5B1791817651%2C152000000%5D%5D%22%5D%5D%5D; FCNEC=%5B%5B%22AKsRol-ovul550hrbmGQ_VoUvwBAYkIJWtnjqJ4ubrqHpd2vKJJUfj4YJRcRC_c6J14jaClkkRe7INFbylTfyXl9REdMU8inwvHOTkYp8hX7Kprf4uSCE4XVdI2qhJ2bFcxBepQuzJm2rrYUNX-HvWqlsLK4-g-ceA%3D%3D%22%5D%5D; hc_search_mode=agent; cf_clearance=ChiOwimajluM7kvP0BhnZ4GT1fS2Kb1Pa-kuFPgBExFuAi2mLwc6xkLXoK7JQTkrdJQpIuC5RkbHdUioKMv9nIkM_T5g8jlM8x1yhRXW9sXnwykphA75kSOxvKLyRpsiURvcIcV8-xAXSioM6AZzYftvDcnckF9j70pG1TBs7uDwUZI4hmkfs9wtX_Bj0BbPE8xqLOA9hzmtJRCQW7fcdzTnfWEQ6mIoe5FuS92pnL6ofxmGhDk0qOKynJ2itbwT1tPhsNa6os4CD9rmYYSHtW4rt3uCrO8zw2O8YlIyYnFsvhIHvg; _gcl_au=1.1.423325430.1791985551.666415243.1795616509.1795616508.1590923349.1795616509.1795616508; __session=eyJhbGciOiJSUzI1NiIsImtpZCI6IjgxODA1ZTc2ZmQ1ZmEyZmQ5MWMyYmIzOWU0YjdlZjA1NDY5YmRkY2UiLCJ0eXAiOiJKV1QifQ.eyJuYW1lIjoiQ2hyaXMgRHVkYSIsInBpY3R1cmUiOiJodHRwczovL2xoMy5nb29nbGV1c2VyY29udGVudC5jb20vYS9BQ2c4b2NJM1FRUEpwNUdZS1BvbThJSWphNnBCNXN0NXoxRHVwTjJqNC0yQ3FNU3pvU2NoVUFEeElnPXM5Ni1jIiwiaXNzIjoiaHR0cHM6Ly9zZWN1cmV0b2tlbi5nb29nbGUuY29tL2hpcmluZ2NhZmUtZWM0ZDYiLCJhdWQiOiJoaXJpbmdjYWZlLWVjNGQ2IiwiYXV0aF90aW1lIjoxNzkxODE3Njc0LCJ1c2VyX2lkIjoiWWpsdmVBTDZ1VmZLSHQ2ZkxuSGVyYzlrcnFFMiIsInN1YiI6IllqbHZlQUw2dVZmS0h0NmZMbkhlcmM5a3JxRTIiLCJpYXQiOjE3OTYwNDI4MDIsImV4cCI6MTc5NjA0NjQwMiwiZW1haWwiOiJkdWRhbWFuQGdtYWlsLmNvbSIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJmaXJlYmFzZSI6eyJpZGVudGl0aWVzIjp7Imdvb2dsZS5jb20iOlsiMTAwNjQxMDMzOTY3MTMwMTEzNTAwIl0sImVtYWlsIjpbImR1ZGFtYW5AZ21haWwuY29tIl19LCJzaWduX2luX3Byb3ZpZGVyIjoiZ29vZ2xlLmNvbSJ9fQ.PfhZLMtzRG2pBrzko3qURMPeU_qOqPCX98KNxrxie4YzFmlODaew6YvQDIjdQFBetPUk0-ioYEI-mNVKyS1crajR5ibgQcn1M-kcy6Gpzq0kdJMB3y902z-ESSkmhfrk9B1lmgLZGfv6FAGDdG8PWGUx6llVudrsTWahDa0Cwa92H20OotSkZ-NCVIWJxW6negmO4IxoCYvIBH8dfbO5B0UirwVJZmDwum7zLBqfmoJrMZgUirKZNHGghzIEF7gOtYnKsWXv44Q4WDQDaS7oy_qRdA6lJFbqGUD_GVqoMpBvtnqpRnjlH0HOjdeDxHGodBthxmILNZwdgJV8g7LT7A; _ga_KJCD0N6Q7T=GS2.1.s1796044004$o39$g0$t1796044004$j60$l0$h0; ph_phc_JGTYtvrmh9S1TaiGImeAB7KKa6u8IB15ZHJJvXkwNbp_posthog=%7B%22%24device_id%22%3A%2201a0f2ef-3b80-7b25-8cf8-9a485070de58%22%2C%22distinct_id%22%3A%22YjlveAL6uVfKHt6fLnHerc9krqE2%22%2C%22%24sesid%22%3A%5B1796044005006%2C%2201a22c90-9b39-76da-9e18-1f7dc8ba35a3%22%2C1796044004151%5D%2C%22%24epp%22%3Atrue%2C%22%24initial_person_info%22%3A%7B%22r%22%3A%22%24direct%22%2C%22u%22%3A%22https%3A%2F%2Fhiringcafe.com%2Fviewjob%2Fpqb9coxsl4kt75co%3Futm_source%3Dchatgpt.com%22%7D%2C%22%24user_state%22%3A%22identified%22%7D';

export const HIRING_CAFE_FEED: Map<number, HiringCafeFeedItem> = new Map([
	[1, { id: 'QBVqMSHOQKHSKFaRXDYiQ', name: 'Remote Software Engineering - Broad', enabled: true, testSearch: false }],
	[2, { id: 'eo5Y-JCxxlcfytL772JyL', name: 'Remote Backend & Integrations', enabled: true, testSearch: false }],
	[3, { id: 'ltld5uVdg9KPc4kyr561Q', name: 'Business applications & modernization', enabled: true, testSearch: false }],
	[4, { id: 'ZsuehqY3MEdjoVziVaHHQ', name: 'API / B2B Integration Engineering', enabled: true, testSearch: false }],
	[5, { id: 'Nf5od57ujHjZgDg2RBPQ4', name: 'IPaaS / Commerce Integrations', enabled: true, testSearch: false }],
	[
		6,
		{
			id: '069cedda-cdf0-47de-a093-0189e55fb53d',
			name: 'TEST - Backend Engineering, All Levels',
			enabled: true,
			testSearch: true,
		},
	],
]);

// export type HiringCafeFeed =
//   (typeof HIRING_CAFE_FEED)[keyof typeof HIRING_CAFE_FEED];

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
