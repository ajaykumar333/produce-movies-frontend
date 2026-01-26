# API Integration Guide

## Overview
The application has been integrated with your backend APIs while maintaining the exact same UI interface. The integration includes:

## Integrated APIs

### Authentication
- **POST** `/auth/signin` - User login
- **POST** `/auth/signup` - User registration

### Movies
- **GET** `/movies/paged-movies` - Get paginated movies (used in Home and Market pages)
- **GET** `/movies/{id}` - Get movie details
- **GET** `/movies/{movieId}/budget-details` - Get movie budget details
- **POST** `/movies/produce` - Buy movie shares
- **POST** `/movies/sell` - Sell movie shares
- **GET** `/movies/{movieId}/users/{userId}/investment` - Get user investment for a movie

### User Portfolio
- **GET** `/users/{userId}/holdings` - Get user's movie holdings (Portfolio page)

### Favorites
- **GET** `/movies/favourite-movies/all?userId={userId}` - Get user's favorite movies
- **POST** `/movies/favourite` - Toggle movie favorite status
- **GET** `/movies/favourite-movies?userId={userId}&movieId={movieId}` - Check if movie is favorited

## Configuration

### Environment Variables
Create a `.env` file in the root directory:
```
VITE_API_URL=http://localhost:8080
VITE_APP_CONTEXT=/api
```

For production:
```
VITE_API_URL=https://your-production-api.com
VITE_APP_CONTEXT=/api
```

## Data Transformation

The application automatically transforms API responses to match the existing UI format:

### API Movie → UI Movie
- `poster` → `posterUrl`
- `actors` → `cast` (split by comma)
- `movieBudget` → `budget`
- `leftOverBudget` → calculated `availableShares`
- Funding progress calculated from budget vs leftOverBudget

### API Holding → UI Investment
- Transforms holding data to investment format for Portfolio page
- Calculates return percentages and current values

## Fallback Behavior

The application gracefully handles API failures:
- Falls back to sample data if API is unavailable
- Shows loading states during API calls
- Displays error messages for failed operations
- Maintains full UI functionality even without API

## Authentication

- User data is stored in localStorage after successful login
- JWT tokens are automatically included in API requests
- Logout clears user data and redirects to home
- Protected routes show authentication prompts

## Sample Data

For features not available in the API (like profit/loss calculations), the application uses calculated sample data to maintain UI consistency.

## Usage

1. Start your backend API server on `http://localhost:8080`
2. Run the frontend application: `npm run dev`
3. The app will automatically connect to your API
4. If API is unavailable, it falls back to sample data

## API Response Handling

All API calls include proper error handling:
- Network errors are caught and displayed to users
- Invalid responses trigger fallback to sample data
- Loading states are shown during API calls
- Success/error toasts provide user feedback

The integration maintains 100% UI compatibility while adding full API functionality.