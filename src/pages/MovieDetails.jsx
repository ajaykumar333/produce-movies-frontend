import { useParams, Link } from "react-router-dom";
import Header from "../components/layout/Header";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { formatCurrency, formatNumber, transformApiMovieToMovie, getCurrentUser } from "@/data/movies";
import { getMovieDetails, buyMovieShares, getUserMovieInvestment } from "@/services/api";
import { ArrowLeft, DollarSign, TrendingUp, Users, Calendar, Minus, Plus } from "lucide-react";

import { useState, useEffect } from "react";
import { useToast } from "../hooks/use-toast";
import { useQuery } from "@tanstack/react-query";

export default function MovieDetails() {
  const { id } = useParams();
  const [shares, setShares] = useState(1);
  const [investmentType, setInvestmentType] = useState('shares'); // 'shares' or 'lots'
  const [movie, setMovie] = useState(null);
  const [isInvesting, setIsInvesting] = useState(false);
  const { toast } = useToast();
  const currentUser = getCurrentUser();
  
  // Fetch movie details from API
  const { data: apiMovie, isLoading, error, refetch: refetchMovie } = useQuery({
    queryKey: ['movieDetails', id],
    queryFn: () => id ? getMovieDetails(id) : Promise.reject('No ID'),
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  // Fetch user investment for this movie
  const { data: userInvestment, refetch: refetchUserInvestment } = useQuery({
    queryKey: ['userInvestment', currentUser?.id, id],
    queryFn: () => currentUser?.id && id ? getUserMovieInvestment(currentUser.id.toString(), id) : Promise.resolve(null),
    enabled: !!currentUser?.id && !!id,
  });

  useEffect(() => {
    if (apiMovie) {
      // Transform API movie to UI format
      const transformedMovie = transformApiMovieToMovie(apiMovie);
      setMovie(transformedMovie);
    }
  }, [apiMovie]);

  if (!movie) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">
            Movie not found
          </h1>
          <Link to="/">
            <Button>Return to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const totalInvestment = investmentType === 'shares' 
    ? shares * (movie?.sharePrice || 0)
    : shares * (apiMovie?.lotPrice || 100000);
  
  const maxShares = movie && investmentType === 'shares' 
    ? Math.floor((apiMovie?.leftOverBudget || 0) / movie.sharePrice) 
    : Math.floor((apiMovie?.leftOverBudget || 0) / (apiMovie?.lotPrice || 100000));
  
  const isInvestmentDisabled = maxShares <= 0 || totalInvestment > (apiMovie?.leftOverBudget || 0) || isInvesting;

  const handleInvest = async () => {
    if (!currentUser || !movie) {
      toast({
        title: "❌ Authentication Required",
        description: "Please log in to invest in movies",
        variant: "destructive",
        duration: 4000,
      });
      return;
    }

    if (isInvestmentDisabled) {
      toast({
        title: "⚠️ Investment Not Available",
        description: "Insufficient budget remaining for this investment amount",
        variant: "destructive",
        duration: 4000,
      });
      return;
    }

    setIsInvesting(true);
    
    try {
      await buyMovieShares({
        userId: currentUser.id,
        movieId: parseInt(movie.id),
        shares: investmentType === 'shares' ? shares : shares * (apiMovie?.lotPrice || 100000) / movie.sharePrice
      });
      
      // Refetch data immediately
      await Promise.all([
        refetchMovie(),
        refetchUserInvestment()
      ]);
      
      toast({
        title: "🎉 Investment Successful!",
        description: `You've successfully invested ${formatCurrency(totalInvestment)} in ${movie.title}. Your investment is now active in your portfolio.`,
        duration: 6000,
      });
      
      // Reset shares to 1
      setShares(1);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to process investment";
      toast({
        title: "💥 Investment Failed",
        description: `Unable to complete your investment: ${errorMessage}. Please try again or contact support.`,
        variant: "destructive",
        duration: 5000,
      });
    } finally {
      setIsInvesting(false);
    }
  };

  return (
    <div className="page">
      <Header />
      
      <main className="pt-16">
        {/* Hero Background */}
        <div className="relative h-50vh sm-h-60vh overflow-hidden">
          <img
            src={movie?.posterUrl || movieImages[movie?.id || "1"] || movieImages["1"]}
            alt={movie?.title || "Movie"}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white-70 to-white-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent" style={{background: 'linear-gradient(to right, rgba(255,255,255,0.8), transparent, transparent)'}} />
          
          {/* Back Button */}
          <div className="absolute top-6 left-0 right-0 container mx-auto px-4 sm-px-6 lg-px-8">
            <Link to="/" className="inline-block">
              <button className="nav-button">
                <ArrowLeft className="h-4 w-4" />
                Back to Discover
              </button>
            </Link>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 sm-px-6 lg-px-8 -mt-32 relative pb-24">
          <div className="grid lg-grid-cols-3 gap-8">
            {/* Left Column - Movie Info */}
            <div className="lg-col-span-2 space-y-8">
              {/* Title Section */}
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <Badge className="bg-indigo-100 text-indigo-700 border-0 uppercase tracking-wider">
                    {movie.status}
                  </Badge>
                  {movie.genre.map((g) => (
                    <Badge key={g} className="bg-slate-100 text-slate-700 border-0 uppercase tracking-wider">
                      {g}
                    </Badge>
                  ))}
                </div>
                
                <h1 className="text-4xl sm-text-5xl font-bold text-slate-900 mb-3 leading-tight">
                  {movie.title}
                </h1>
                
                <p className="text-xl text-slate-600 italic mb-6">
                  "{movie.tagline}"
                </p>

                <p className="text-slate-700 text-lg leading-relaxed">
                  {movie.description}
                </p>
              </div>

              {/* Credits */}
              <div className="grid sm-grid-cols-2 gap-6">
                <div className="p-6 rounded-xl bg-white border border-slate-200">
                  <h3 className="text-sm uppercase tracking-wider text-slate-500 mb-3">
                    Director
                  </h3>
                  <p className="text-lg font-medium text-slate-900">{movie.director}</p>
                </div>
                <div className="p-6 rounded-xl bg-white border border-slate-200">
                  <h3 className="text-sm uppercase tracking-wider text-slate-500 mb-3">
                    Main Cast
                  </h3>
                  <p className="text-lg font-medium text-slate-900">
                    {movie.cast.slice(0, 3).join(", ")}
                  </p>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 sm-grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-white border border-slate-200 text-center">
                  <DollarSign className="h-6 w-6 text-indigo-600 mx-auto mb-2" />
                  <p className="text-xs text-slate-500 mb-1">Budget</p>
                  <p className="font-semibold text-slate-900">{formatCurrency(movie.budget)}</p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-slate-200 text-center">
                  <TrendingUp className="h-6 w-6 text-indigo-600 mx-auto mb-2" />
                  <p className="text-xs text-slate-500 mb-1">Expected Return</p>
                  <p className="font-semibold text-indigo-600">
                    +{Number(movie.expectedReturn).toLocaleString(undefined, {
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 2
                    })}%
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-slate-200 text-center">
                  <Users className="h-6 w-6 text-slate-500 mx-auto mb-2" />
                  <p className="text-xs text-slate-500 mb-1">Available Shares</p>
                  <p className="font-semibold text-slate-900">{formatNumber(movie.availableShares)}</p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-slate-200 text-center">
                  <Calendar className="h-6 w-6 text-slate-500 mx-auto mb-2" />
                  <p className="text-xs text-slate-500 mb-1">Release</p>
                  <p className="font-semibold text-slate-900">
                    {new Date(movie.releaseDate).toLocaleDateString("en-US", {
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>

              {/* Funding Progress */}
              <div className="p-6 rounded-xl bg-white border border-slate-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium text-slate-900">Funding Progress</h3>
                  <span className="text-lg font-bold text-indigo-600">{movie.fundingProgress}%</span>
                </div>
                <div className="h-3 rounded-full bg-slate-200 overflow-hidden mb-3">
                  <div
                    className="h-full rounded-full bg-indigo-600 transition-all duration-500"
                    style={{ width: `${movie.fundingProgress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">
                    {formatCurrency(movie.budget * (movie.fundingProgress / 100))} raised
                  </span>
                  <span className="text-slate-500">
                    Goal: {formatCurrency(movie.budget)}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column - Investment Card */}
            <div className="lg-col-span-1">
              <div className="sticky top-24 p-6 rounded-2xl bg-white border border-slate-200">
              
                {/* Current Holdings */}
                {userInvestment && (
                  <div className="mb-6">
                    <h4 className="font-medium text-slate-900 mb-4">Your Current Holdings</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-white border border-slate-200 text-center">
                        <Users className="h-6 w-6 text-slate-500 mx-auto mb-2" />
                        <p className="text-xs text-slate-500 mb-1">Shares Owned</p>
                        <p className="font-semibold text-slate-900">{userInvestment.shares || 0}</p>
                      </div>
                      <div className="p-4 rounded-xl bg-white border border-slate-200 text-center">
                        <Calendar className="h-6 w-6 text-slate-500 mx-auto mb-2" />
                        <p className="text-xs text-slate-500 mb-1">Lots Owned</p>
                        <p className="font-semibold text-slate-900">{userInvestment.lots || 0}</p>
                      </div>
                      <div className="p-4 rounded-xl bg-white border border-slate-200 text-center col-span-2">
                        <DollarSign className="h-6 w-6 text-indigo-600 mx-auto mb-2" />
                        <p className="text-xs text-slate-500 mb-1">Total Investment</p>
                        <p className="font-semibold text-slate-900">{formatCurrency(userInvestment.investedAmount || 0)}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Investment Type Toggle */}
                <div className="mb-6">
                  <label className="text-sm text-slate-600 mb-3 block">
                    Investment Type
                  </label>
                  <div className="investment-selector-grid">
                    <button
                      type="button"
                      onClick={() => {
                        setInvestmentType('shares');
                        setShares(1);
                      }}
                      className={`investment-type-button ${
                        investmentType === 'shares' ? 'active' : ''
                      }`}
                    >
                      Shares
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setInvestmentType('lots');
                        setShares(1);
                      }}
                      className={`investment-type-button ${
                        investmentType === 'lots' ? 'active' : ''
                      }`}
                    >
                      Lots
                    </button>
                  </div>
                </div>

                {/* Share/Lot Price */}
                <div className="p-6 rounded-xl bg-white border border-slate-200 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">
                      {investmentType === 'shares' ? 'Share Price' : 'Lot Price'}
                    </span>
                    <span className="text-2xl font-bold text-slate-900">
                      {investmentType === 'shares' 
                        ? formatCurrency(movie.sharePrice)
                        : formatCurrency(apiMovie?.lotPrice || 100000)
                      }
                    </span>
                  </div>
                  {investmentType === 'lots' && (
                    <p className="text-xs text-slate-500 mt-2">
                      1 lot = {Math.floor((apiMovie?.lotPrice || 100000) / movie.sharePrice)} shares
                    </p>
                  )}
                </div>

                {/* Shares/Lots Selector */}
                <div className="mb-6">
                  <label className="text-sm font-medium text-slate-700 mb-3 block">
                    Number of {investmentType === 'shares' ? 'Shares' : 'Lots'}
                  </label>
                  <div className="flex items-center justify-center gap-4">
                    <button
                      type="button"
                      className="nav-button h-12 w-12"
                      onClick={() => setShares(Math.max(1, shares - 1))}
                      disabled={shares <= 1 || isInvestmentDisabled}
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    
                    <div className="flex-1 max-w-24">
                      <Input
                        type="number"
                        value={shares}
                        onChange={(e) =>
                          setShares(Math.min(maxShares, Math.max(1, parseInt(e.target.value) || 1)))
                        }
                        className="text-center text-2xl font-bold border-2 h-12 rounded-xl focus:border-indigo-400 focus:ring-indigo-100"
                        min={1}
                        max={maxShares}
                        disabled={isInvestmentDisabled}
                      />
                    </div>
                    
                    <button
                      type="button"
                      className="nav-button h-12 w-12"
                      onClick={() => setShares(Math.min(maxShares, shares + 1))}
                      disabled={shares >= maxShares || isInvestmentDisabled}
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  
                  <div className="flex justify-between text-xs text-slate-500 mt-3">
                    <span>Max {maxShares} {investmentType}</span>
                    <span>Budget: {formatCurrency(apiMovie?.leftOverBudget || 0)}</span>
                  </div>
                  
                  {isInvestmentDisabled && !isInvesting && (
                    <div className="flex items-center gap-2 mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                      <span className="text-red-500">⚠️</span>
                      <p className="text-sm text-red-600 font-medium">
                        Insufficient budget remaining
                      </p>
                    </div>
                  )}
                </div>

                {/* Quick Amounts */}
                <div className="mb-6">
                  <label className="text-sm font-medium text-slate-700 mb-3 block">
                    Quick Select
                  </label>
                  <div className="grid grid-cols-4 gap-3">
                    {[1, 5, 10, 25].map((amount) => (
                      <button
                        key={amount}
                        type="button"
                        className={`nav-button h-12 ${
                          shares === amount ? 'active' : ''
                        }`}
                        onClick={() => setShares(Math.min(amount, maxShares))}
                        disabled={amount > maxShares || isInvestmentDisabled}
                      >
                        {amount}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Investment Summary */}
                <div className="space-y-3 mb-6 pb-6 border-b border-slate-200">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">{investmentType === 'shares' ? 'Shares' : 'Lots'}</span>
                    <span className="text-slate-900">{shares}</span>
                  </div>
                 
                </div>

                {/* Total */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-lg font-medium text-slate-900">Total Investment</span>
                  <span className="text-2xl font-bold text-indigo-600">
                    {formatCurrency(totalInvestment)}
                  </span>
                </div>

                {/* CTA */}
                <button
                  type="button"
                  className={`w-full h-14 text-lg font-semibold transition-all duration-300 rounded-xl cursor-pointer ${
                    isInvestmentDisabled 
                      ? 'bg-slate-300 text-slate-500 cursor-not-allowed opacity-60' 
                      : isInvesting
                      ? 'bg-indigo-500 text-white cursor-wait'
                      : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-xl hover:scale-105 text-white'
                  }`}
                  onClick={handleInvest}
                  disabled={isInvestmentDisabled}
                >
                  {isInvesting ? (
                    <div className="flex items-center justify-center gap-3">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing Investment...
                    </div>
                  ) : isInvestmentDisabled ? (
                    'Investment Unavailable'
                  ) : (
                    <div className="flex items-center justify-center gap-2">
                      <DollarSign className="h-5 w-5" />
                      Invest Now
                    </div>
                  )}
                </button>

                <p className="text-xs text-center text-slate-500 mt-4">
                  By investing, you agree to our Terms of Service
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
