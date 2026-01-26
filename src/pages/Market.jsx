import Header from "@/components/layout/Header";
import { formatCurrency, formatNumber, transformApiMovieToMovie } from "@/data/movies";
import { getPagedMovies } from "@/services/api";
import { TrendingUp, TrendingDown, Film, DollarSign, BarChart3 } from "lucide-react";
import { Link } from "react-router-dom";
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

export default function Market() {
  const [displayMovies, setDisplayMovies] = useState([]);
  
  // Fetch movies from API
  const { data: apiResponse, isLoading, error } = useQuery({
    queryKey: ['marketMovies'],
    queryFn: () => getPagedMovies("", 0, 50),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  useEffect(() => {
    if (apiResponse && apiResponse.content && apiResponse.content.length > 0) {
      // Transform API movies to UI format
      const transformedMovies = apiResponse.content.map(transformApiMovieToMovie);
      setDisplayMovies(transformedMovies);
    }
  }, [apiResponse]);
  
  const topPerformers = [...displayMovies].sort((a, b) => b.expectedReturn - a.expectedReturn).slice(0, 3);
  const totalMarketCap = displayMovies.reduce((acc, m) => acc + m.budget, 0);
  const avgReturn = displayMovies.length > 0 ? displayMovies.reduce((acc, m) => acc + m.expectedReturn, 0) / displayMovies.length : 0;

  return (
    <div className="page">
      <Header />
      
      <main className="pt-16" style={{paddingTop: '5rem'}}>
        <div className="container mx-auto px-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-slate-900 mb-4">
              Market Overview
            </h1>
            <p className="text-xl text-slate-600">
              Real-time insights into movie investment trends
            </p>
          </div>

          {/* Market Stats */}
          <div className="stats-grid mb-16">
            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon bg-indigo-100">
                  <DollarSign className="h-6 w-6 text-indigo-600" />
                </div>
                <span className="text-slate-600 font-medium">Total Market Cap</span>
              </div>
              <p className="stat-value">{formatCurrency(totalMarketCap)}</p>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon bg-emerald-100">
                  <TrendingUp className="h-6 w-6 text-emerald-600" />
                </div>
                <span className="text-slate-600 font-medium">Avg. Expected Return</span>
              </div>
              <p className="text-3xl font-bold text-emerald-600">+{avgReturn.toFixed(1)}%</p>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon bg-slate-100">
                  <Film className="h-6 w-6 text-slate-600" />
                </div>
                <span className="text-slate-600 font-medium">Active Projects</span>
              </div>
              <p className="stat-value">{displayMovies.length}</p>
            </div>
          </div>

          {/* Top Performers */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">
              Top Performers
            </h2>
            <div className="grid grid-cols-1 sm-grid-cols-3 gap-6">
              {topPerformers.map((movie, index) => (
                <Link
                  key={movie.id}
                  to={`/movie/${movie.id}`}
                  className="flex items-center gap-4 p-6 rounded-2xl bg-white border border-slate-200 hover-border-indigo-300 shadow-card hover-shadow-elevated transition-all group"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 font-bold">
                    #{index + 1}
                  </span>
                  <div className="flex-shrink-0 w-12 h-16 rounded-lg overflow-hidden">
                    <img
                      src={movie.posterUrl || movieImages[movie.id] || movieImages["1"]}
                      alt={movie.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-slate-900 hover-text-indigo-600 transition-colors truncate">
                      {movie.title}
                    </h3>
                    <p className="text-slate-600">
                      {movie.genre[0]}
                    </p>
                  </div>
                 <div className="text-right">
                    <p className="text-xl font-bold text-emerald-600">
                      +{Number(movie.expectedReturn).toFixed(2)}%
                    </p>
                    <p className="text-xs text-slate-500">
                      Expected
                    </p>
                  </div>

                </Link>
              ))}
            </div>
          </div>

          {/* All Movies Table */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-8">
              All Investments
            </h2>
            <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-card">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50">
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                        Movie
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                        Status
                      </th>
                      <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">
                        Share Price
                      </th>
                      <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">
                        Available
                      </th>
                      <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">
                        Funded
                      </th>
                      <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">
                        Return
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayMovies.map((movie) => (
                      <tr
                        key={movie.id}
                        className="border-b border-slate-100 hover-bg-slate-50 transition-colors cursor-pointer"
                        onClick={() => window.location.href = `/movie/${movie.id}`}
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-4">
                            <div className="flex-shrink-0 w-10 h-14 rounded-lg overflow-hidden">
                              <img
                                src={movie.posterUrl || movieImages[movie.id] || movieImages["1"]}
                                alt={movie.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div>
                              <p className="font-semibold text-slate-900">{movie.title}</p>
                              <p className="text-sm text-slate-600">
                                {movie.genre.slice(0, 2).join(", ")}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex px-3 py-1 text-sm rounded-full bg-indigo-100 text-indigo-700 capitalize">
                            {movie.status.replace("-", " ")}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right font-semibold text-slate-900">
                          {formatCurrency(movie.sharePrice)}
                        </td>
                        <td className="px-6 py-4 text-right text-slate-600">
                          {formatNumber(movie.availableShares)}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <div className="w-16 h-2 rounded-full bg-slate-200 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-indigo-600"
                                style={{ width: `${movie.fundingProgress}%` }}
                              />
                            </div>
                            <span className="text-sm text-slate-600">
                              {movie.fundingProgress}%
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <span className="font-bold text-emerald-600">
                            +{Number(movie.expectedReturn).toFixed(2)}%
                          </span>

                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
