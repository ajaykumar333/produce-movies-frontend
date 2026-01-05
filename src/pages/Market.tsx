import { Header } from "@/components/layout/Header";
import { movies, formatCurrency, formatNumber } from "@/data/movies";
import { TrendingUp, TrendingDown, Film, DollarSign, BarChart3 } from "lucide-react";
import { Link } from "react-router-dom";

import eclipseImg from "@/assets/movies/eclipse.jpg";
import canvasImg from "@/assets/movies/canvas.jpg";
import velocityImg from "@/assets/movies/velocity.jpg";
import gardenImg from "@/assets/movies/garden.jpg";
import quantumImg from "@/assets/movies/quantum.jpg";
import desertImg from "@/assets/movies/desert.jpg";

const movieImages: Record<string, string> = {
  "1": eclipseImg,
  "2": canvasImg,
  "3": velocityImg,
  "4": gardenImg,
  "5": quantumImg,
  "6": desertImg,
};

export default function Market() {
  const topPerformers = [...movies].sort((a, b) => b.expectedReturn - a.expectedReturn).slice(0, 3);
  const totalMarketCap = movies.reduce((acc, m) => acc + m.budget, 0);
  const avgReturn = movies.reduce((acc, m) => acc + m.expectedReturn, 0) / movies.length;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="mb-8">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-2">
              Market Overview
            </h1>
            <p className="text-muted-foreground">
              Real-time insights into movie investment trends
            </p>
          </div>

          {/* Market Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
            <div className="p-6 rounded-xl bg-card border border-border/50">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <DollarSign className="h-5 w-5 text-primary" />
                </div>
                <span className="text-sm text-muted-foreground">Total Market Cap</span>
              </div>
              <p className="text-2xl font-bold text-foreground">{formatCurrency(totalMarketCap)}</p>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border/50">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10">
                  <TrendingUp className="h-5 w-5 text-green-500" />
                </div>
                <span className="text-sm text-muted-foreground">Avg. Expected Return</span>
              </div>
              <p className="text-2xl font-bold text-green-500">+{avgReturn.toFixed(1)}%</p>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border/50">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                  <Film className="h-5 w-5 text-muted-foreground" />
                </div>
                <span className="text-sm text-muted-foreground">Active Projects</span>
              </div>
              <p className="text-2xl font-bold text-foreground">{movies.length}</p>
            </div>
          </div>

          {/* Top Performers */}
          <div className="mb-12">
            <h2 className="font-display text-xl font-semibold text-foreground mb-6">
              Top Performers
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {topPerformers.map((movie, index) => (
                <Link
                  key={movie.id}
                  to={`/movie/${movie.id}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border/50 hover:border-primary/50 transition-all group"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary font-bold text-sm">
                    #{index + 1}
                  </span>
                  <div className="flex-shrink-0 w-12 h-16 rounded-lg overflow-hidden">
                    <img
                      src={movieImages[movie.id]}
                      alt={movie.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-foreground group-hover:text-primary transition-colors truncate">
                      {movie.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {movie.genre[0]}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-green-500">
                      +{movie.expectedReturn}%
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Expected
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* All Movies Table */}
          <div>
            <h2 className="font-display text-xl font-semibold text-foreground mb-6">
              All Investments
            </h2>
            <div className="rounded-xl border border-border/50 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border/50 bg-card">
                      <th className="px-4 py-3 text-left text-xs uppercase tracking-wider text-muted-foreground">
                        Movie
                      </th>
                      <th className="px-4 py-3 text-left text-xs uppercase tracking-wider text-muted-foreground">
                        Status
                      </th>
                      <th className="px-4 py-3 text-right text-xs uppercase tracking-wider text-muted-foreground">
                        Share Price
                      </th>
                      <th className="px-4 py-3 text-right text-xs uppercase tracking-wider text-muted-foreground">
                        Available
                      </th>
                      <th className="px-4 py-3 text-right text-xs uppercase tracking-wider text-muted-foreground">
                        Funded
                      </th>
                      <th className="px-4 py-3 text-right text-xs uppercase tracking-wider text-muted-foreground">
                        Return
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {movies.map((movie) => (
                      <tr
                        key={movie.id}
                        className="border-b border-border/30 hover:bg-secondary/30 transition-colors cursor-pointer"
                        onClick={() => window.location.href = `/movie/${movie.id}`}
                      >
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex-shrink-0 w-10 h-14 rounded-lg overflow-hidden">
                              <img
                                src={movieImages[movie.id]}
                                alt={movie.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div>
                              <p className="font-medium text-foreground">{movie.title}</p>
                              <p className="text-xs text-muted-foreground">
                                {movie.genre.slice(0, 2).join(", ")}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <span className="inline-flex px-2 py-1 text-xs rounded-full bg-primary/10 text-primary capitalize">
                            {movie.status.replace("-", " ")}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-right font-medium text-foreground">
                          {formatCurrency(movie.sharePrice)}
                        </td>
                        <td className="px-4 py-4 text-right text-muted-foreground">
                          {formatNumber(movie.availableShares)}
                        </td>
                        <td className="px-4 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <div className="w-16 h-1.5 rounded-full bg-secondary overflow-hidden">
                              <div
                                className="h-full rounded-full bg-primary"
                                style={{ width: `${movie.fundingProgress}%` }}
                              />
                            </div>
                            <span className="text-sm text-muted-foreground">
                              {movie.fundingProgress}%
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <span className="font-semibold text-green-500">
                            +{movie.expectedReturn}%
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
