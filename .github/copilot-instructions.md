# Gemini Recipe Parser - AI Coding Conventions

## Architecture Overview

This is a **full-stack application** with separate React (Vite) frontend and Node.js (Express) backend.

- **Frontend**: `gemini-recipe-parser/` - React SPA with Tailwind CSS v4, TypeScript, Vite

### Key Architectural Decisions

1. **Dual Authentication Flow**: Google OAuth (cookie-based) → JWT token exchange for API requests
3. **Cross-Origin Setup**: CORS configured for `localhost:3000` (React) and `localhost:7053` (API) with credentials support


### Copilot Agent mode - Command Line

- Git Bash on Windows
- Node.js, npm
- VSCode with Git integration

Use Unix style paths and commands where possible.

## Authentication Flow (Critical)

The auth system uses a **two-stage token exchange**:

```
1. User clicks "Login with Google" → `/auth/google-login`
2. Backend redirects to Google → Returns with session cookie
3. Browser redirected to `/auth/verify` (React route)
4. React calls `/auth/exchange-token` (sends cookie) → Returns JWT
5. JWT stored in-memory, attached to all API requests via `recipeApi` interceptor
```

**Implementation Details:**
- `AuthContext.tsx` manages global auth state with `login(accessToken, userData)` and `logout()`
- `recipeApi.ts` (axios instance) auto-attaches JWT via `Authorization: Bearer {token}` header

**Never** manually add Authorization headers - always use the `recipeApi` axios instance from `services/recipeApi.ts`.

## API Communication Patterns

### Frontend → Backend

```typescript
// ✅ CORRECT: Use recipeApi instance (auto-adds JWT)
import recipeApi from './recipeApi';
const response = await recipeApi.post('/api/recipes', recipeData);

// ❌ WRONG: Don't use raw axios or fetch
const response = await axios.post('...'); // Missing auth!
```

### Recipe Parsing Data Flow

```
URL Input (RecipeParser.tsx) 
  → scrapeRecipe(url) [services/recipeScraperService.ts]
```

## Environment Configuration

### Frontend (.env.local)
```bash
GEMINI_API_KEY=your_gemini_api_key
VITE_API_BASE_URL=https://localhost:7053
```
- Variables exposed via `vite.config.ts` using `loadEnv()` and `define` config
- Access in code: `import.meta.env.VITE_API_BASE_URL` (NOT `process.env`)

## Running the Application

### Frontend
```bash
cd gemini-recipe-parser
npm install
npm run dev  # Starts on localhost:3000
```

## MongoDB Patterns

- **Collection Setup**: `IMongoCollection<Recipe>` registered as singleton in DI
- **Convention**: Camel case field names (`ConventionPack` with `CamelCaseElementNameConvention`)
- **User Isolation**: All queries filter by `UserId` (e.g., `Builders<Recipe>.Filter.Eq(r => r.UserId, userId)`)
- **Pagination**: Use `PaginatedResult<T>` DTO with `Skip()` and `Limit()` methods

## Common Patterns

### Type Safety Between Frontend/Backend

- Frontend types in `types.ts` (e.g., `Recipe`, `PaginatedResult<T>`)
- Keep these in sync manually - no code generation currently used

### Error Handling

- Frontend catches in try/catch, displays user-friendly messages in UI state

## Critical Files Reference

| Purpose | File Path |
|---------|-----------|
| Auth flow coordination | `context/AuthContext.tsx` |
| API client w/ auto-auth | `services/recipeApi.ts` |

## Known Limitations

- No refresh token rotation (JWT expires per `Jwt:ExpiresInMinutes` setting)
- Frontend stores JWT in memory (lost on page refresh - needs localStorage/sessionStorage implementation)
