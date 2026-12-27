# Architecture

## Goal
Record personal expenses and send today's total by email, for one user, at zero cost.

## Flow
```mermaid
flowchart TD
  A[Web page] -->|HTTP request| B[Express API]
  B --> C{Valid input and key?}
  C -->|No| D[Return error]
  C -->|Yes| E[(MongoDB Atlas)]
  E --> F[Calculate today's total]
  F --> G[Send email via Gmail]
```

## Folder structure (planned)
```
src/
  config/     environment and database connection
  models/     Mongoose schemas
  routes/     API endpoints
  services/   totals and email logic
public/       web page
tests/        automated tests
docs/         documentation
```

## Data model: Expense
| Field | Type | Rule |
|---|---|---|
| amountPaise | Integer | Required, greater than 0 |
| category | String | Food, Travel, Shopping, Bills, Other |
| note | String | Optional, max 200 characters |
| spentOn | String (YYYY-MM-DD) | Date in Asia/Kolkata |
| requestId | String | Unique, stops double entries |
| createdAt, updatedAt | Date | Added by Mongoose |

## API (planned)
| Method | Path | Purpose |
|---|---|---|
| GET | /health | Is the server running |
| POST | /api/expenses | Add an expense |
| GET | /api/expenses | List expenses |
| PATCH | /api/expenses/:id | Edit |
| DELETE | /api/expenses/:id | Delete |
| GET | /api/summary/today | Total and category split |

## Edge cases
| Case | Handling |
|---|---|
| Empty, negative or text amount | Reject with 400 |
| Very large amount | Set a maximum limit |
| Decimal rounding errors | Store integer paise |
| Midnight and server timezone | Always use Asia/Kolkata |
| Double submit | Unique requestId |
| Email fails | Keep the saved expense, log the error |
| Database is down | Return 503, do not claim success |
| Unknown category or long note | Reject with 400 |
| Invalid expense id | Return 400 or 404 |
| No expenses today | Total is 0 |

## Security
- Secrets live only in `.env`
- API key required for all `/api` routes
- Validate types to block query injection
- Show notes as text, never as HTML
- Rate limit requests

## Limitations
- Single user only
- Runs on a laptop at first, so it stops when the laptop is off
- Daily summary works only while the app is running
- Needs internet for MongoDB and email
- Gmail and Atlas free plans have usage limits

## Advantages and disadvantages
| Advantages | Disadvantages |
|---|---|
| Full control of code and data | More work than Google Forms |
| Good learning and portfolio project | Security and upkeep are our job |
| Zero cost | Free plans have limits |

## Decisions
| Decision | Reason |
|---|---|
| MongoDB over SQLite | Data stays in the cloud if hosting changes |
| Integer paise | Accurate money calculations |
| Plain HTML and JS | Learn basics before frameworks |
| Email in its own service | Easy to replace if a host blocks SMTP |

## Phases
0. Setup and docs
1. Basic server
2. Database, add and list
3. Validation and tests
4. Web page
5. Email alert
6. Edit, delete, summary
7. Budget warning, daily summary
8. Security, CI, deployment
