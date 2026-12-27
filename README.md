# Kharcha Tracker

A small personal expense tracker: add an expense from a web page, save it in MongoDB, and get today's total by email. Built for learning automation, at zero cost.

**Status:** Planning done, development not started.

## Why this project
Daily expenses are easy to forget. This app records them and reports the total automatically.

It started as a Google Form + Sheet + Apps Script prototype. It is being rebuilt with our own code to learn APIs, databases, testing and Git workflow.

## Planned features
- [ ] Add and list expenses
- [ ] Input validation and tests
- [ ] Web page
- [ ] Email alert with today's total
- [ ] Edit, delete and category summary
- [ ] Budget warning and daily summary
- [ ] Security, CI and deployment

## Tech stack
| Part | Tool |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express |
| Database | MongoDB Atlas (free cluster), Mongoose |
| Email | Nodemailer with a Gmail App Password |

## Setup
Run instructions will be added with Phase 1. Copy `.env.example` to `.env` and fill in your own values. Never commit `.env`.

## Documents
- [Architecture](docs/ARCHITECTURE.md): design, API, data model, edge cases, limitations
- [Workflow](docs/WORKFLOW.md): branches, commits, pull requests
- [Changelog](CHANGELOG.md): what changed and when
