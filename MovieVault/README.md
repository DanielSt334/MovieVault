# MovieVault

A React Native movie catalogue application built with Expo. MovieVault allows users to discover movies, view detailed information, and manage their personal movie collections.

# 1. Project Overview

MovieVault is a mobile application that uses The Movie Database (TMDB) API to display movie information.

**Main features:**
- Browse trending and popular movies.
- Search for movies.
- View detailed movie information.
- Add and remove movies from Favorites.
- Add and remove movies from the Watchlist.
- Create an account and log in.
- Manage account information through the Profile screen.

# 2. User Access & Permissions

Users must create an account or log in to access the main application.

Authenticated users can access:
- Home
- Movie Details
- Favorites
- Watchlist
- Profile

# 3. Authentication & Session Handling

- User registration and login are implemented using MockAPI.
- Input validation is performed during registration and login.
- Protected navigation prevents unauthenticated users from accessing the main application.
- User sessions are stored using Expo SecureStore.
- Existing sessions are restored when the application is reopened.
- Users can log out from the Profile screen.

# 4. Navigation Structure

The application uses two types of navigators:

- Native Stack Navigator – handles authentication screens and movie details.
- Bottom Tab Navigator – provides access to the main application sections.

The bottom navigation contains:
- Home
- Watchlist
- Favorites
- Profile

# 5. List → Details Flow

- Movies are displayed in lists on the Home screen.
- Each movie card displays its poster, title, release year, and rating.
- Selecting a movie opens the Movie Details screen.
- The selected movie is passed through navigation parameters.
- Additional movie information is retrieved from TMDB.

# 6. Data Source & Backend

**TMDB API**
- Provides trending and popular movies.
- Provides movie search functionality.
- Provides detailed movie information.
- Provides movie posters and backdrops.

**MockAPI**
- Stores registered user accounts.
- Stores user Favorites and Watchlist entries.
- Supports retrieving, creating, and deleting records.

**Expo SecureStore**
- Stores the user's session locally and securely.

# 7. Data Operations (CRUD)

| Operation | Implementation 

| GET       | Retrieve users, Favorites, Watchlist entries, and movie information. 
| POST      | Register users and add movies to Favorites or Watchlist. 
| PUT/PATCH | --- (Not done) |
| DELETE    | Remove movies from Favorites and Watchlist. 

# 8. Forms & Validation

- Login Form
- Registration Form

# 9. Forms in the Application

**Login Form**

- Email is required.
- Email format is validated.

- Password is required.
- Password must contain at least 8 characters.


**Registration Form**

- Username is required.
- Username must contain 3–20 characters.
- Username can contain only letters, numbers, and underscores.

- Email is required and must have a valid format.

- Password must contain at least 8 characters, an uppercase letter, a lowercase letter, and a number.

- Password confirmation must match the password.

# 10. Native Device Features

--- (Not done)

# 11. Typical User Flow

1. The user opens MovieVault.
2. The user registers a new account or logs in.
3. The application restores the user's session when available.
4. The user browses trending and popular movies on the Home screen.
5. The user searches for movies or selects a movie to view its details.
6. The user adds movies to Favorites or Watchlist.
7. The user accesses their saved movies through the corresponding tabs.
8. The user can log out from the Profile screen.

# 12. Error & Edge Case Handling

- Form validation prevents invalid login and registration submissions.
- Error messages are displayed when authentication fails.
- Loading indicators are displayed during data requests.
- Empty states are displayed when Favorites or Watchlist contain no movies.
- Error states are provided when data cannot be retrieved.
- Duplicate movie entries are prevented in Favorites and Watchlist.
- Pull-to-refresh is supported on movie collection screens.

# Installation & Setup

1. Clone the repository.

2. Install dependencies:

   npm install

3. Create a .env file in the project root and add your TMDB API key:

   EXPO_PUBLIC_TMDB_API_KEY=your_api_key_here

4. Start the application:

   npx expo start

# APK Download

[Download MovieVault APK] https://github.com/IFreshI/MovieVault/releases/download/v1.0.0/application-ed32e2be-3475-47d0-99ce-a08ab1355a0b.apk
