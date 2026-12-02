import fs from 'fs';
import { HiringCafeFormattedOutput, SaveSearchResponse, Hit, Job } from './models/HiringCafeSaveSearch';
import { HIRING_CAFE_FEED, HIRING_CAFE_SAVED_SEARCH_PATH, hiringCafeApiClient } from './api/hiringCafe';

const DATA_PATH = './data';
const DATE_SUFFIX = new Date().toISOString().split('T')[0];
const REPROCESS_LAST_FEED = false;
const PROCESS_TEST_FEEDS = false;

async function run(): Promise<void> {
	const feedResults: Hit[] = [];

	// Check if directory exists
	if (!fs.existsSync(DATA_PATH)) {
		console.log(`Directory does not exist: ${DATA_PATH}`);
		return;
	}

	if (REPROCESS_LAST_FEED) {
		console.log('==============================================');
		console.log('=========== Reprocessing last feed ===========');
		console.log('==============================================');
		// console.log(JSON.parse(process.env.HC_SAVED_SEARCHES ?? ''));
	} else {
		console.log('==============================================');
	}

	for (const [_feedId, feedItem] of HIRING_CAFE_FEED) {
		// Make sure the feed is enabled and filter out test feeds if not processing them
		if (!feedItem.enabled) continue;
		if ((PROCESS_TEST_FEEDS && !feedItem.testSearch) || (!PROCESS_TEST_FEEDS && feedItem.testSearch)) continue;

		console.log(`\nProcessing feed: ${feedItem.name}`);

		let currentFeedData;
		if (REPROCESS_LAST_FEED) {
			currentFeedData = await getSavedSearchFileContents(feedItem.id);
		} else {
			currentFeedData = await getSavedSearchResults(feedItem.id);
		}

		if (currentFeedData) {
			feedResults.push(...currentFeedData.feed.results.hits);
			// currentFeedData.feed.results.hits.forEach((hit: Hit) =>
			//   feedResults.add(hit),
			// );
		}
	}

	// const seen = new Set<number>();
	const seen = new Set<string>();
	const duplicatJobs: Hit[] = [];
	let debugJob: Hit | undefined;
	const uniqueJobs = feedResults.filter((job) => {
		if (seen.has(job.id)) {
			duplicatJobs.push(job);
			// if (job.id === 'paradox___highmarkhealth___PDX_HH_7037FF9A-434C-434A-93F9-2E0B4F8D9B85_24238822') {
			// 	console.log(`Duplicate job found: ${job.job_information.title}\n-- ${debugJob?.id}\n-- ${job.id}`);
			// }
			return false;
		}
		seen.add(job.id);
		if (!debugJob && job.id === 'paradox___highmarkhealth___PDX_HH_7037FF9A-434C-434A-93F9-2E0B4F8D9B85_24238822') {
			debugJob = job;
		}
		return true;
	});
	// console.log(seen);
	console.log(`\nDuplicate job entries found: ${duplicatJobs.length}`);
	// console.log(`${duplicatJobs.map((job) => job.id).join('\n')}`);

	const output: HiringCafeFormattedOutput = {
		exportedAt: new Date(),
		source: 'Hiring Cafe',
		jobs: uniqueJobs.map((j: Hit) => formatJobHit(j)),
	};

	const outputFile = `${DATA_PATH}/hiring_cafe_output-${DATE_SUFFIX}.json`;
	fs.writeFileSync(outputFile, JSON.stringify(output, null, 2));

	console.log(`Output written to ${outputFile}`);
}

function formatJobHit(j: Hit): Job {
	const job_data = j.v5_processed_job_data;

	return {
		id: j.id,
		job_incarnation: j.job_incarnation,
		company: job_data.company_name,
		// title: job_data.core_job_title,
		title: j.job_information.job_title_raw,
		location: job_data.formatted_workplace_location,
		workplaceStates: job_data.workplace_states ? job_data.workplace_states : [],
		workplaceType: job_data.workplace_type,
		salaryMin: job_data.yearly_min_compensation,
		salaryMax: job_data.yearly_max_compensation,
		url: j.apply_url,
		requirements: job_data.role_activities ? job_data.role_activities : [],
		requirementsSummary: job_data.requirements_summary,
		postedAt: job_data.estimated_publish_date ? new Date(job_data.estimated_publish_date) : undefined,
		technologies_used: job_data.technical_tools ? job_data.technical_tools : [],
	};
}

async function getSavedSearchResults(feed: string): Promise<SaveSearchResponse | undefined> {
	const CONSOLE_PREFIX = '-- ';
	console.log(`${CONSOLE_PREFIX}Fetching saved search results for feed: ${feed}`);

	// if current feed file exists, archive it to the done directory and add a date suffix
	const FEED_FILE = `${DATA_PATH}/${feed}.json`;
	const COMPLETED_DIR = `${DATA_PATH}/done`;
	if (fs.existsSync(FEED_FILE)) {
		if (!fs.existsSync(COMPLETED_DIR)) {
			fs.mkdirSync(COMPLETED_DIR);
		}
		const archivedFile = `${COMPLETED_DIR}/${feed}-${DATE_SUFFIX}.json`;
		console.log(`${CONSOLE_PREFIX}Archiving existing feed file to: ${archivedFile}`);
		fs.renameSync(FEED_FILE, archivedFile);
	}

	// grab the feed data from the API call
	const savedSearchData = await hiringCafeApiClient.get<SaveSearchResponse>(
		`${HIRING_CAFE_SAVED_SEARCH_PATH}?feed=${feed}`,
	);

	if (!savedSearchData) {
		console.log(`${CONSOLE_PREFIX}No saved search data found for feed: ${feed}`);
		return undefined;
	}

	const myData = savedSearchData.data;
	// console.log(JSON.stringify(myData).substring(0, 100));

	// write the feed data to the feed file  // write the feed data to the feed file
	fs.writeFileSync(FEED_FILE, JSON.stringify(myData, null, 2));

	// return the feed data as parsed JSON object;
	return myData;
}

async function getSavedSearchFileContents(feed: string): Promise<SaveSearchResponse | undefined> {
	const FEED_FILE = `${DATA_PATH}/${feed}.json`;
	if (!fs.existsSync(FEED_FILE)) {
		return undefined;
	}
	const fileContents = fs.readFileSync(FEED_FILE, 'utf-8');
	return JSON.parse(fileContents) as SaveSearchResponse;
}

run();
