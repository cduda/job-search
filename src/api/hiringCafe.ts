import 'dotenv/config';

import { apiClient } from './api';
import { InternalAxiosRequestConfig } from 'axios';

export const HIRING_CAFE_SAVED_SEARCH_PATH = process.env.HC_SAVED_SEARCH_PATH ?? 'default-feed';
export const HIRING_CAFE_HOST = process.env.HC_HOST ?? 'https://default.host.com/api/';
export const HIRING_CAFE_CURRENT_COOKIE = process.env.HC_COOKIE_HEADER ?? 'COOKIE-HEADER';

// Not really sensitive data. Just IDs specific to only me and my saved searches.
export const HIRING_CAFE_FEED: Map<number, HiringCafeFeedItem> = new Map([
	[1, { id: 'QBVqMSHOQKHSKFaRXDYiQ', name: 'Remote Software Engineering - Broad', enabled: true, testSearch: false }],
	[2, { id: 'eo5Y-JCxxlcfytL772JyL', name: 'Remote Backend & Integrations', enabled: false, testSearch: false }],
	[
		3,
		{ id: 'ltld5uVdg9KPc4kyr561Q', name: 'Business applications & modernization', enabled: false, testSearch: false },
	],
	[4, { id: 'ZsuehqY3MEdjoVziVaHHQ', name: 'API / B2B Integration Engineering', enabled: false, testSearch: false }],
	[5, { id: 'Nf5od57ujHjZgDg2RBPQ4', name: 'IPaaS / Commerce Integrations', enabled: false, testSearch: false }],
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

// export const HIRING_CAFE_FEED: Map<number, HiringCafeFeedItem> = new Map(
// 	JSON.parse(process.env.HC_SAVED_SEARCHES ?? ''),
// );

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
