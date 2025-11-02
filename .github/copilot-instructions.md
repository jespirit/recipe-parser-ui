# Gemini Recipe Parser - AI Coding Conventions

## Architecture Overview

This is a **full-stack monorepo** with separate React (Vite) frontend and .NET 8 Web API backend:

- **Frontend**: `gemini-recipe-parser/` - React SPA with Tailwind CSS v4, TypeScript, Vite
- **Backend**: `RecipeWebApi/` - ASP.NET Core 8 REST API with MongoDB, JWT auth, Google OAuth

### Key Architectural Decisions

1. **Dual Authentication Flow**: Google OAuth (cookie-based) → JWT token exchange for API requests
2. **Mock vs Real Services**: Backend uses `MockRecipeScraperService` by default (see `Program.cs:155`). Switch to `RecipeScraperService` for Playwright-based web scraping
3. **Cross-Origin Setup**: CORS configured for `localhost:3000` (React) and `localhost:7053` (API) with credentials support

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
- Backend uses dual auth schemes: `Constants.AuthCookieScheme` for cookie-based, `JwtBearerDefaults` for API
- All `/api/recipes/*` endpoints require JWT (`[Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]`)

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

### Backend Service Registration

Services in `Program.cs` use specific lifetimes:
- `AddSingleton`: `IUserService`, `ITokenService`, MongoDB `IMongoClient` (thread-safe, shared state)
- `AddScoped`: `IRecipeService`, `IRecipeScraperService` (per-request, DB operations)

### Recipe Parsing Data Flow

```
URL Input (RecipeParser.tsx) 
  → scrapeRecipe(url) [services/recipeScraperService.ts]
    → POST /api/recipescraper/scrape [RecipeScraperController.cs]
      → MockRecipeScraperService.ScrapeRecipeAsync() [returns dummy data]
      → OR RecipeScraperService (Playwright scraping, disabled by default)
```

## Environment Configuration

### Frontend (.env.local)
```bash
GEMINI_API_KEY=your_gemini_api_key
VITE_API_BASE_URL=https://localhost:7053
```
- Variables exposed via `vite.config.ts` using `loadEnv()` and `define` config
- Access in code: `import.meta.env.VITE_API_BASE_URL` (NOT `process.env`)

### Backend (appsettings.Development.json)
```json
{
  "MongoDbSettings": { "ConnectionString": "mongodb://localhost:27017", "DatabaseName": "CookbookDb" },
  "Jwt": { "Key": "32+ char secret", "Issuer": "...", "Audience": "..." },
  "Cors": { "AllowedOrigins": ["http://localhost:3000"] },
  "Authentication:Google": { "ClientId": "...", "ClientSecret": "..." }
}
```
- Google OAuth secrets stored via User Secrets: `dotnet user-secrets set "Authentication:Google:ClientId" "..."`

## Running the Application

### Frontend
```bash
cd gemini-recipe-parser
npm install
npm run dev  # Starts on localhost:3000
```

### Backend
```bash
cd RecipeWebApi/RecipeWebApi
dotnet run   # Starts on localhost:7053 (HTTPS)
```
- **MongoDB Required**: Ensure MongoDB running on `localhost:27017`
- Check `Program.cs:155` to toggle between Mock/Real scraper service

## MongoDB Patterns

- **Collection Setup**: `IMongoCollection<Recipe>` registered as singleton in DI
- **Convention**: Camel case field names (`ConventionPack` with `CamelCaseElementNameConvention`)
- **User Isolation**: All queries filter by `UserId` (e.g., `Builders<Recipe>.Filter.Eq(r => r.UserId, userId)`)
- **Pagination**: Use `PaginatedResult<T>` DTO with `Skip()` and `Limit()` methods

## Common Patterns

### Adding New API Endpoints

1. Create controller method with `[Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]`
2. Extract user ID: `var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);`
3. Frontend call via `recipeApi.post('/api/your-endpoint', data)` - no manual auth needed

### Type Safety Between Frontend/Backend

- Frontend types in `types.ts` (e.g., `Recipe`, `PaginatedResult<T>`)
- Backend models in `Models/` (e.g., `Recipe.cs`, `DTOs/PaginatedResult.cs`)
- Keep these in sync manually - no code generation currently used

### Error Handling

- Backend logs via `ILogger<T>` injected into controllers/services
- Frontend catches in try/catch, displays user-friendly messages in UI state
- JWT failures logged in `JwtBearerEvents` (see `Program.cs:84-120`)

## Critical Files Reference

| Purpose | File Path |
|---------|-----------|
| Auth flow coordination | `context/AuthContext.tsx` |
| API client w/ auto-auth | `services/recipeApi.ts` |
| Backend DI & middleware | `RecipeWebApi/Program.cs` |
| Recipe CRUD operations | `RecipeWebApi/Controllers/RecipeController.cs` |
| MongoDB service layer | `RecipeWebApi/Services/RecipeService.cs` |
| OAuth callback handling | `RecipeWebApi/Controllers/AuthController.cs` |

## Known Limitations

- Recipe scraper currently returns mock data (`MockRecipeScraperService`)
- No refresh token rotation (JWT expires per `Jwt:ExpiresInMinutes` setting)
- Frontend stores JWT in memory (lost on page refresh - needs localStorage/sessionStorage implementation)
- CORS configured for localhost only - update `Cors:AllowedOrigins` for production
