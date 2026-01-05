export interface Movie {
  id: string;
  title: string;
  tagline: string;
  genre: string[];
  director: string;
  cast: string[];
  budget: number;
  sharePrice: number;
  totalShares: number;
  availableShares: number;
  maxInvestment: number;
  releaseDate: string;
  status: 'funding' | 'production' | 'post-production' | 'released';
  posterUrl: string;
  description: string;
  expectedReturn: number;
  fundingProgress: number;
}

export const movies: Movie[] = [
  {
    id: "1",
    title: "Eclipse of Shadows",
    tagline: "When darkness falls, heroes rise",
    genre: ["Action", "Sci-Fi", "Thriller"],
    director: "Elena Martinez",
    cast: ["Marcus Chen", "Sofia Reyes", "David Okonkwo"],
    budget: 45000000,
    sharePrice: 250,
    totalShares: 180000,
    availableShares: 95000,
    maxInvestment: 50000,
    releaseDate: "2026-07-15",
    status: "funding",
    posterUrl: "/movies/eclipse.jpg",
    description: "In a world where shadows have become sentient, a group of unlikely heroes must navigate a reality where darkness is alive and hungry for power.",
    expectedReturn: 18.5,
    fundingProgress: 47,
  },
  {
    id: "2",
    title: "The Last Canvas",
    tagline: "Art is eternal, but time is not",
    genre: ["Drama", "Mystery"],
    director: "Jean-Pierre Dubois",
    cast: ["Isabella Romano", "Thomas Wright", "Akira Tanaka"],
    budget: 18000000,
    sharePrice: 150,
    totalShares: 120000,
    availableShares: 28000,
    maxInvestment: 25000,
    releaseDate: "2026-04-22",
    status: "production",
    posterUrl: "/movies/canvas.jpg",
    description: "A dying artist discovers her final masterpiece holds the key to a century-old mystery that could change the art world forever.",
    expectedReturn: 24.2,
    fundingProgress: 77,
  },
  {
    id: "3",
    title: "Velocity",
    tagline: "Speed has no limits",
    genre: ["Action", "Sports"],
    director: "Ryan Mitchell",
    cast: ["Jake Morrison", "Luna Park", "Omar Hassan"],
    budget: 62000000,
    sharePrice: 300,
    totalShares: 206667,
    availableShares: 145000,
    maxInvestment: 75000,
    releaseDate: "2026-11-08",
    status: "funding",
    posterUrl: "/movies/velocity.jpg",
    description: "A disgraced F1 driver gets one last chance at redemption in the most dangerous race ever conceived—through the streets of Monaco at midnight.",
    expectedReturn: 15.8,
    fundingProgress: 30,
  },
  {
    id: "4",
    title: "Whispers in the Garden",
    tagline: "Some secrets are better left buried",
    genre: ["Horror", "Thriller"],
    director: "Sarah Chen",
    cast: ["Emily Watson", "Michael Torres", "Nina Patel"],
    budget: 12000000,
    sharePrice: 100,
    totalShares: 120000,
    availableShares: 18000,
    maxInvestment: 15000,
    releaseDate: "2026-10-31",
    status: "post-production",
    posterUrl: "/movies/garden.jpg",
    description: "A family inherits a Victorian mansion with a beautiful garden, only to discover the flowers are nourished by something unspeakable.",
    expectedReturn: 32.5,
    fundingProgress: 85,
  },
  {
    id: "5",
    title: "Quantum Hearts",
    tagline: "Love defies the laws of physics",
    genre: ["Romance", "Sci-Fi"],
    director: "Alex Kim",
    cast: ["Zoe Parker", "Ryan Chen", "Aisha Johnson"],
    budget: 35000000,
    sharePrice: 200,
    totalShares: 175000,
    availableShares: 70000,
    maxInvestment: 40000,
    releaseDate: "2026-02-14",
    status: "production",
    posterUrl: "/movies/quantum.jpg",
    description: "Two quantum physicists discover they're living in parallel universes and must find a way to be together before their realities collapse.",
    expectedReturn: 21.7,
    fundingProgress: 60,
  },
  {
    id: "6",
    title: "Desert Storm",
    tagline: "Survival is just the beginning",
    genre: ["War", "Drama", "Action"],
    director: "Ahmed Khalil",
    cast: ["John Baker", "Maria Santos", "Yuki Yamamoto"],
    budget: 78000000,
    sharePrice: 350,
    totalShares: 222857,
    availableShares: 178000,
    maxInvestment: 100000,
    releaseDate: "2026-12-18",
    status: "funding",
    posterUrl: "/movies/desert.jpg",
    description: "Based on true events, a multinational peacekeeping force must navigate impossible choices in the heart of a war zone.",
    expectedReturn: 14.2,
    fundingProgress: 20,
  },
];

export interface Investment {
  id: string;
  movieId: string;
  shares: number;
  purchasePrice: number;
  currentValue: number;
  purchaseDate: string;
  returnPercentage: number;
}

export const userInvestments: Investment[] = [
  {
    id: "inv-1",
    movieId: "2",
    shares: 50,
    purchasePrice: 7500,
    currentValue: 8925,
    purchaseDate: "2025-11-15",
    returnPercentage: 19,
  },
  {
    id: "inv-2",
    movieId: "4",
    shares: 120,
    purchasePrice: 12000,
    currentValue: 15600,
    purchaseDate: "2025-10-28",
    returnPercentage: 30,
  },
  {
    id: "inv-3",
    movieId: "5",
    shares: 25,
    purchasePrice: 5000,
    currentValue: 5350,
    purchaseDate: "2025-12-01",
    returnPercentage: 7,
  },
];

export const getMovieById = (id: string): Movie | undefined => {
  return movies.find(movie => movie.id === id);
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('en-US').format(num);
};
