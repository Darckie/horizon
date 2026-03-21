# Horizon - AI-Powered Short Story App (MVP)

Horizon is a mobile-first short story platform where users create stories with AI assistance and insert free stock images into structured story content.

## Stack

- Frontend: Expo React Native
- Backend: Node.js + Express
- Database: MongoDB Atlas
- AI: Hugging Face Inference API (can swap with Ollama later)
- Images: Pexels API

## MVP Architecture

- `screens/*`: app UI (create, browse, detail, dashboard)
- `services/*`: frontend API service layer
- `backend/src/models/*`: MongoDB schemas
- `backend/src/controllers/*`: request handlers
- `backend/src/routes/*`: API routes
- `backend/src/services/ai/*`: AI prompt templates + provider call

This keeps one deployable backend service and one mobile app (no microservices).

## Data Model (MongoDB)

### User

```json
{
  "_id": "ObjectId",
  "name": "Emma",
  "email": "emma@example.com",
  "avatarUrl": "https://...",
  "createdAt": "ISODate",
  "updatedAt": "ISODate"
}
```

### Story

```json
{
  "_id": "ObjectId",
  "userId": "ObjectId",
  "title": "Moon Rabbit",
  "description": "A dreamy bedtime story",
  "tags": ["magic", "calming"],
  "coverImage": "https://...",
  "status": "draft",
  "wordCount": 420,
  "blocks": [
    { "id": "b1", "type": "text", "text": "Once upon a moonlit night..." },
    { "id": "b2", "type": "image", "url": "https://...", "alt": "moon", "credit": "Pexels / Alex" },
    { "id": "b3", "type": "text", "text": "The rabbit hopped into the sky..." }
  ],
  "createdAt": "ISODate",
  "updatedAt": "ISODate"
}
```

## API Endpoints (MVP)

Base URL: `/api`

### Story CRUD

- `POST /stories`
- `GET /stories?userId=<id>&status=draft|published`
- `GET /stories/:id`
- `PUT /stories/:id`
- `DELETE /stories/:id`

Create request example:

```json
{
  "userId": "665ba4f9a98f0e777f8d96aa",
  "title": "The Brave Little Bunny",
  "description": "A tiny bunny finds courage",
  "tags": ["animals", "adventure"],
  "status": "draft",
  "blocks": [
    { "id": "t1", "type": "text", "text": "Bunny woke up early..." }
  ]
}
```

Create response example:

```json
{
  "story": {
    "_id": "665bb2e4bf11f3904e0cf9ef",
    "title": "The Brave Little Bunny",
    "status": "draft",
    "wordCount": 120
  }
}
```

### AI Endpoints

- `POST /ai/continue` `{ "content": "..." }`
- `POST /ai/improve` `{ "content": "..." }`
- `POST /ai/tone` `{ "content": "...", "tone": "horror" }`
- `POST /ai/ideas` `{ "prompt": "space adventure for kids" }`

Example response:

```json
{ "result": "Improved or generated story text..." }
```

### Image Search

- `GET /images/search?query=forest`

Example response:

```json
{
  "images": [
    {
      "id": "1234",
      "thumbUrl": "https://images.pexels.com/...",
      "fullUrl": "https://images.pexels.com/...",
      "alt": "forest",
      "author": "Photographer Name"
    }
  ]
}
```

## Prompt Templates (Used in backend)

- Continue: "Continue the short story in under 120 words..."
- Improve: "Improve for grammar, clarity, readability..."
- Tone change: "Rewrite in `<tone>` while preserving events..."
- Ideas: "Generate 5 concise short story ideas for `<prompt>`..."

## AI UX Best Practices (MVP)

- Keep AI as optional actions (`Continue`, `Improve`, `Change Tone`, `Generate Idea`)
- Always let users edit AI output before publish
- Store AI output as normal text blocks, not hidden metadata
- Show loading state and allow retry on failures
- Keep prompts short and deterministic for consistent output

## Setup

### Frontend

1. `npm install`
2. `npm run start`

### Backend

1. `cd backend`
2. `npm install`
3. Copy `.env.example` to `.env` and set keys
4. `npm run dev`

Update `app.json` `expo.extra.apiBaseUrl` if backend host changes.
