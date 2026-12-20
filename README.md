# MoodRecords

MoodRecords is a mood tracking application backend built with Node.js, Express and SQLite.

The application allows users to manage mood categories and mood records. It also provides dashboard statistics and a list of the five most recent mood records.

## Technologies

- Node.js
- Express.js
- SQLite
- better-sqlite3

## Requirements

- Node.js
- npm

## Installation

Clone the repository and navigate to the project directory:

```bash
git clone https://github.com/VladimirBartunek/MoodRecords.git
cd MoodRecords
```

Install dependencies:

```bash
npm install
```

## Running the application

Start the application in development mode:

```bash
npm run dev
```

Or start it normally:

```bash
npm start
```

The API runs at:

`http://localhost:3000`

The SQLite database is created automatically when the application starts.

## API Endpoints

### Categories

| Method | Endpoint | Description |
|---|---|---|
| GET | `/categories` | Get all categories |
| GET | `/categories/:id` | Get a category by ID |
| POST | `/categories` | Create a category |
| PUT | `/categories/:id` | Update a category |
| DELETE | `/categories/:id` | Delete a category |

### Mood Records

| Method | Endpoint | Description |
|---|---|---|
| GET | `/mood-records` | Get all mood records |
| GET | `/mood-records/:id` | Get a mood record by ID |
| POST | `/mood-records` | Create a mood record |
| PUT | `/mood-records/:id` | Update a mood record |
| DELETE | `/mood-records/:id` | Delete a mood record |

### Dashboard

| Method | Endpoint | Description |
|---|---|---|
| GET | `/dashboard` | Get dashboard statistics and the five most recent records |

## Data Model

The application uses two entities:

**Category**
- `id` – unique identifier
- `name` – category name

**MoodRecord**
- `id` – unique identifier
- `date` – record date
- `time` – record time
- `categoryId` – reference to a category
- `note` – optional note

One category can be associated with multiple mood records. Each mood record belongs to exactly one category.

## Validation

The backend validates incoming data, including:

- Required fields
- Category name length and uniqueness
- Date and time formats
- Existence of the referenced category
- Note length
- Prevention of future mood records

A category cannot be deleted while mood records reference it.