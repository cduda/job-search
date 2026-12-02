# Job Search

A Node.js and TypeScript tool that collects jobs from Hiring Cafe saved searches and writes a deduplicated JSON file.

## Requirements

- Node.js 18 or newer
- npm

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `data` directory:

   ```bash
   mkdir -p data
   ```

3. Create a `.env` file in the project root with your Hiring Cafe settings:

   ```dotenv
   HC_SAVED_SEARCH_PATH=/saved-search-results
   HC_HOST=https://hiringcafe.com/api
   HC_COOKIE_HEADER=your-cookie-header
   HC_SAVED_SEARCHES='[[1,{"id":"saved-search-id","name":"My Search","enabled":true,"testSearch":false}]]'
   ```

   `HC_SAVED_SEARCHES` must be valid JSON containing an array of saved search entries.

## Run

```bash
npm run hiringCafe
```

The program writes the combined, deduplicated job results to:

```text
data/hiring_cafe_output-YYYY-MM-DD.json
```
