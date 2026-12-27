# Kharcha Tracker

A personal expense tracker: add expenses from a web page, save them in MongoDB, and get totals by email.

**Status:** Features complete, runs locally.

## Features

- [x] Add, list, edit and delete expenses
- [x] Input validation and tests
- [x] Web page
- [x] Email alert, category summary, budget warning, daily summary
- [x] API key, rate limit, CI
- [ ] Online deployment

## Setup

1. `npm install`
2. Copy `.env.example` to `.env` and fill in the values
3. `npm start`
4. Open http://localhost:3000 and enter your API key

Run tests with `npm test`. Never commit `.env`.

## Settings

| Name                           | Meaning                                               |
| ------------------------------ | ----------------------------------------------------- |
| MONGODB_URI                    | Atlas connection string                               |
| API_KEY                        | Long random secret for the API                        |
| GMAIL_USER, GMAIL_APP_PASSWORD | Email sending                                         |
| DAILY_BUDGET                   | Warning limit in rupees, empty to turn off            |
| ALERT_MODE                     | `instant` (every entry) or `daily` (only over budget) |
| SUMMARY_TIME                   | Daily email time in India, HH:MM, empty to turn off   |

## Documents

- [Architecture](docs/ARCHITECTURE.md)
- [Workflow](docs/WORKFLOW.md)
- [Changelog](CHANGELOG.md)
