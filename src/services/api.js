const API_BASE = 'http://localhost:8080/api';

// Get auth token from localStorage
const getAuthToken = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  return user.token;
};

// Create headers with auth token
const getAuthHeaders = () => {
  const token = getAuthToken();
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

/* ================= AUTH ================= */

// Login user
export const loginUser = async (email, password) => {
  const response = await fetch(`${API_BASE}/auth/signin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || 'Login failed');
  }

  return response.json();
};

// Signup user
export const signupUser = async (userData) => {
  const response = await fetch(`${API_BASE}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || 'Signup failed');
  }

  return response.text();
};

/* ================= MOVIES ================= */

export const getHomePageMovies = async (search = '', page = 0, size = 100) => {
  const response = await fetch(
    `${API_BASE}/movies/paged-movies?page=${page}&size=${size}&search=${encodeURIComponent(search)}`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch movies');
  }

  const data = await response.json();
  return data.content;
};

export const getPagedMovies = async (search = '', page = 0, size = 22) => {
  const response = await fetch(
    `${API_BASE}/movies/paged-movies?page=${page}&size=${size}&search=${encodeURIComponent(search)}`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch paged movies');
  }

  return response.json();
};

// Movie details
export const getMovieDetails = async (movieId) => {
  const response = await fetch(`${API_BASE}/movies/${movieId}`);

  if (!response.ok) {
    throw new Error('Movie not found');
  }

  return response.json();
};

// Movie budget & limits
export const getMovieBudgetDetails = async (movieId) => {
  const response = await fetch(
    `${API_BASE}/movies/${movieId}/budget-details`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch budget details');
  }

  return response.json();
};

// Buy shares
export const buyMovieShares = async (produceMovieRequest) => {
  try {
    const response = await fetch(`${API_BASE}/movies/produce`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(produceMovieRequest),
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(err || 'Failed to produce movie');
    }

    return true;
  } catch (error) {
    console.error('Error while producing movie:', error);
    throw error;
  }
};

// Sell shares
export const sellMovieShares = async (produceMovieRequest) => {
  const response = await fetch(`${API_BASE}/movies/sell`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(produceMovieRequest),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(err);
  }

  return true;
};

// User investment for a movie
export const getUserMovieInvestment = async (userId, movieId) => {
  const response = await fetch(
    `${API_BASE}/movies/${movieId}/users/${userId}/investment`
  );

  if (!response.ok) {
    return null;
  }

  return response.json();
};

/* ================= USERS ================= */

// Get all holdings for a user
export const getUserHoldings = async (userId) => {
  if (!userId) return [];

  const response = await fetch(`${API_BASE}/users/${userId}/holdings`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    console.error('Failed to fetch user holdings');
    return [];
  }

  return response.json();
};

/* ================= ADMIN / WRITE APIs ================= */

// Create movie
export const createMovie = async (movieDto) => {
  const response = await fetch(`${API_BASE}/movies`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(movieDto),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(err || 'Failed to create movie');
  }

  return response.json();
};

// Update movie
export const updateMovie = async (id, movieDto) => {
  const response = await fetch(`${API_BASE}/movies/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(movieDto),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(err || 'Failed to update movie');
  }

  return response.json();
};

// Delete movie
export const deleteMovie = async (id) => {
  const response = await fetch(`${API_BASE}/movies/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(err || 'Failed to delete movie');
  }

  return true;
};

/* ================= FAVORITES ================= */

export const getUserFavoriteMovies = async (userId) => {
  if (!userId) {
    throw new Error('User ID is required');
  }

  const response = await fetch(
    `${API_BASE}/movies/favourite-movies/all?userId=${userId}`,
    { headers: getAuthHeaders() }
  );

  if (!response.ok) {
    throw new Error('Failed to fetch favorite movies');
  }

  return response.json();
};

export const toggleMovieFavorite = async (userId, movieId, isLiked) => {
  const response = await fetch(`${API_BASE}/movies/favourite`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ userId, movieId, isLiked }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(err || 'Failed to update favorite status');
  }

  return response.json();
};

export const getFavouriteMovie = async (userId, movieId) => {
  const response = await fetch(
    `${API_BASE}/movies/favourite-movies?userId=${userId}&movieId=${movieId}`,
    { headers: getAuthHeaders() }
  );

  if (!response.ok) {
    return null;
  }

  return response.json();
};

/* ================= USER APIs ================= */

// Create user (backward compatibility)
export const createUser = async (user) => {
  return signupUser(user);
};

// Update user
export const updateUser = async (id, user) => {
  const response = await fetch(`${API_BASE}/users/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(user),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(err || 'Failed to update user');
  }

  return response.json();
};

// Get user by ID
export const getUserById = async (id) => {
  const response = await fetch(`${API_BASE}/users/${id}`);

  if (!response.ok) {
    throw new Error('Failed to fetch user');
  }

  return response.json();
};

/* ================= HELPERS ================= */

export const formatCurrency = (amount) => {
  if (amount === null || amount === undefined) return '$0';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatNumber = (num) => {
  if (num === null || num === undefined) return '0';
  return new Intl.NumberFormat('en-US').format(num);
};

export const calculateFundingProgress = (movie) => {
  if (!movie.movieBudget || !movie.leftOverBudget) return 0;
  const funded = movie.movieBudget - movie.leftOverBudget;
  return Math.round((funded / movie.movieBudget) * 100);
};

export const getMovieStatus = (movie) => {
  const progress = calculateFundingProgress(movie);
  if (progress >= 100) return 'Fully Funded';
  if (progress >= 75) return 'Almost Funded';
  if (progress >= 50) return 'Halfway';
  return 'Open';
};
