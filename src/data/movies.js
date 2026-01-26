export const getMovieById = (id) => {
  // This function is kept for backward compatibility but will return undefined
  // since we're using API data only
  return undefined;
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatNumber = (num) => {
  return new Intl.NumberFormat('en-US').format(num);
};

// Transform API movie to UI movie format
export const transformApiMovieToMovie = (apiMovie) => {
  const fundingProgress = apiMovie.movieBudget > 0 
    ? Math.round(((apiMovie.movieBudget - apiMovie.leftOverBudget) / apiMovie.movieBudget) * 100)
    : 0;
  
  const availableShares = apiMovie.leftOverBudget && apiMovie.sharePrice 
    ? Math.floor(apiMovie.leftOverBudget / apiMovie.sharePrice)
    : 0;
  
  const totalShares = apiMovie.movieBudget && apiMovie.sharePrice
    ? Math.floor(apiMovie.movieBudget / apiMovie.sharePrice)
    : 0;

  return {
    id: apiMovie.id.toString(),
    title: apiMovie.title,
    tagline: apiMovie.plot || `${apiMovie.year} ${apiMovie.type}`,
    genre: apiMovie.genre ? apiMovie.genre.split(', ') : ['Drama'],
    director: apiMovie.director,
    cast: apiMovie.actors ? apiMovie.actors.split(', ') : [],
    budget: apiMovie.movieBudget,
    sharePrice: apiMovie.sharePrice,
    totalShares,
    availableShares,
    maxInvestment: (apiMovie.maxUserLots || 20) * (apiMovie.lotPrice || 100000),
    releaseDate: apiMovie.released || `${apiMovie.year}-01-01`,
    status: fundingProgress >= 100 ? 'production' : 'funding',
    posterUrl: apiMovie.poster,
    description: apiMovie.plot || `A ${apiMovie.year} ${apiMovie.type} directed by ${apiMovie.director}.`,
    expectedReturn: Math.random() * 20 + 10, // Sample data since not in API
    fundingProgress
  };
};

// Transform API holding to Investment format
export const transformApiHoldingToInvestment = (holding) => {
  const currentValue = holding.shares * holding.movie.sharePrice;
  const returnPercentage = holding.investedAmount > 0 
    ? Math.round(((currentValue - holding.investedAmount) / holding.investedAmount) * 100)
    : 0;

  return {
    id: `inv-${holding.id}`,
    movieId: holding.movie.id.toString(),
    shares: holding.shares,
    purchasePrice: holding.investedAmount,
    currentValue,
    purchaseDate: holding.createdAt.split('T')[0],
    returnPercentage
  };
};

// Get current user from localStorage
export const getCurrentUser = () => {
  try {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return user.id ? user : null;
  } catch {
    return null;
  }
};