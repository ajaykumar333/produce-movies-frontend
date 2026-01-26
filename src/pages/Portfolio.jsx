import { Link, Navigate } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { formatCurrency, transformApiHoldingToInvestment, getCurrentUser } from "@/data/movies";
import { getUserHoldings } from "@/services/api";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Film,
  ArrowUpRight,
  PieChart,
  BarChart3,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

import eclipseImg from "@/assets/movies/eclipse.jpg";
import canvasImg from "@/assets/movies/canvas.jpg";
import velocityImg from "@/assets/movies/velocity.jpg";
import gardenImg from "@/assets/movies/garden.jpg";
import quantumImg from "@/assets/movies/quantum.jpg";
import desertImg from "@/assets/movies/desert.jpg";

const movieImages = {
  "1": eclipseImg,
  "2": canvasImg,
  "3": velocityImg,
  "4": gardenImg,
  "5": quantumImg,
  "6": desertImg,
};

export default function Portfolio() {
  const [displayInvestments, setDisplayInvestments] = useState([]);
  const currentUser = getCurrentUser();
  
  console.log('Current user:', currentUser); // Debug log
  
  // Show loading or login prompt if no user
  if (!currentUser) {
    return (
      <div className="page">
        <Header />
        <main className="pt-16" style={{paddingTop: '5rem'}}>
          <div className="container mx-auto px-4 sm-px-6 lg-px-8 py-12">
            <div className="text-center py-16">
              <Film className="h-12 w-12 text-slate-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                Please log in to view your portfolio
              </h3>
              <p className="text-slate-600 mb-6">
                You need to be logged in to access your investment portfolio
              </p>
              <Link to="/auth">
                <Button>Sign In</Button>
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }
  
  // Fetch user holdings from API
  const { data: apiHoldings, isLoading, error } = useQuery({
    queryKey: ['userHoldings', currentUser.id],
    queryFn: () => getUserHoldings(currentUser.id.toString()),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  useEffect(() => {
    if (apiHoldings && apiHoldings.length > 0) {
      // Transform API holdings to UI format
      const transformedInvestments = apiHoldings.map(transformApiHoldingToInvestment);
      setDisplayInvestments(transformedInvestments);
    }
  }, [apiHoldings]);
  
  const totalInvested = displayInvestments.reduce((acc, inv) => acc + inv.purchasePrice, 0);
  const totalValue = displayInvestments.reduce((acc, inv) => acc + inv.currentValue, 0);
  const totalReturn = totalInvested > 0 ? ((totalValue - totalInvested) / totalInvested) * 100 : 0;
  const totalProfit = totalValue - totalInvested;

  return (
    <div className="page">
      <Header />
      
      <main className="pt-16" style={{paddingTop: '5rem'}}>
        <div className="container mx-auto px-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-slate-900 mb-4">
              Your Portfolio
            </h1>
            <p className="text-xl text-slate-600">
              Track your movie investments and returns
            </p>
          </div>

          {/* Stats Overview */}
          <div className="stats-grid mb-16">
            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon bg-indigo-100">
                  <DollarSign className="h-6 w-6 text-indigo-600" />
                </div>
                <span className="text-slate-600 font-medium">Total Invested</span>
              </div>
              <p className="stat-value">{formatCurrency(totalInvested)}</p>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon bg-slate-100">
                  <PieChart className="h-6 w-6 text-slate-600" />
                </div>
                <span className="text-slate-600 font-medium">Current Value</span>
              </div>
              <p className="stat-value">{formatCurrency(totalValue)}</p>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon bg-emerald-100">
                  <TrendingUp className="h-6 w-6 text-emerald-600" />
                </div>
                <span className="text-slate-600 font-medium">Total Return</span>
              </div>
              <p className="text-3xl font-bold text-emerald-600">+{totalReturn.toFixed(1)}%</p>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon bg-indigo-100">
                  <BarChart3 className="h-6 w-6 text-indigo-600" />
                </div>
                <span className="text-slate-600 font-medium">Total Profit</span>
              </div>
              <p className="text-3xl font-bold text-indigo-600">{formatCurrency(totalProfit)}</p>
            </div>
          </div>

          {/* Investments List */}
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-slate-900">
                Your Investments
              </h2>
              <span className="text-slate-600">
                {displayInvestments.length} active investments
              </span>
            </div>

            {displayInvestments.map((investment) => {
              const movieData = apiHoldings?.find(h => h.id.toString() === investment.id.replace('inv-', ''))?.movie;
              const displayMovie = movieData ? {
                id: movieData.id.toString(),
                title: movieData.title,
                genre: movieData.genre ? movieData.genre.split(', ') : ['Drama'],
                posterUrl: movieData.poster
              } : null;
              
              if (!displayMovie) return null;

              const isPositive = investment.returnPercentage >= 0;

              return (
                <Link
                  key={investment.id}
                  to={`/movie/${displayMovie.id}`}
                  className="flex items-center gap-6 p-6 rounded-2xl bg-white border border-slate-200 hover-border-indigo-300 shadow-card hover-shadow-elevated transition-all group"
                >
                  {/* Movie Poster */}
                  <div className="flex-shrink-0 w-16 h-24 rounded-xl overflow-hidden">
                    <img
                      src={displayMovie.posterUrl || movieImages[displayMovie.id] || movieImages["1"]}
                      alt={displayMovie.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Movie Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-slate-900 hover-text-indigo-600 transition-colors mb-2">
                      {displayMovie.title}
                    </h3>
                    <p className="text-slate-600 mb-3">
                      {investment.shares} shares @ {formatCurrency(investment.purchasePrice / investment.shares)}
                    </p>
                    <div className="flex items-center gap-2 text-slate-500">
                      <Film className="h-4 w-4" />
                      <span>{displayMovie.genre?.slice(0, 2).join(", ") || 'Drama'}</span>
                    </div>
                  </div>

                  {/* Investment Values */}
                  <div className="text-right">
                    <p className="text-2xl font-bold text-slate-900 mb-2">
                      {formatCurrency(investment.currentValue)}
                    </p>
                    <div
                      className={`flex items-center justify-end gap-2 text-lg font-semibold ${
                        isPositive ? "text-emerald-600" : "text-red-500"
                      }`}
                    >
                      {isPositive ? (
                        <TrendingUp className="h-5 w-5" />
                      ) : (
                        <TrendingDown className="h-5 w-5" />
                      )}
                      <span>
                        {isPositive ? "+" : ""}
                        {investment.returnPercentage}%
                      </span>
                    </div>
                    <p className="text-slate-500 mt-1">
                      {isPositive ? "+" : ""}
                      {formatCurrency(investment.currentValue - investment.purchasePrice)}
                    </p>
                  </div>

                  {/* Arrow */}
                  <ArrowUpRight className="h-6 w-6 text-slate-400 hover-text-indigo-600 transition-colors flex-shrink-0" />
                </Link>
              );
            })}
          </div>

          {/* Empty State CTA */}
          {displayInvestments.length === 0 && (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Film className="h-8 w-8 text-slate-400" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                No investments yet
              </h3>
              <p className="text-slate-600 mb-8 max-w-md mx-auto">
                Start building your portfolio by investing in exciting film projects
              </p>
              <Link to="/">
                <Button className="bg-indigo-600 hover-bg-indigo-700 text-white px-8 py-3">
                  Discover Movies
                </Button>
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
