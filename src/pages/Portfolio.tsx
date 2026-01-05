import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { userInvestments, getMovieById, formatCurrency } from "@/data/movies";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Film,
  ArrowUpRight,
  PieChart,
  BarChart3,
} from "lucide-react";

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

export default function Portfolio() {
  const totalInvested = userInvestments.reduce((acc, inv) => acc + inv.purchasePrice, 0);
  const totalValue = userInvestments.reduce((acc, inv) => acc + inv.currentValue, 0);
  const totalReturn = ((totalValue - totalInvested) / totalInvested) * 100;
  const totalProfit = totalValue - totalInvested;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="mb-8">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-2">
              Your Portfolio
            </h1>
            <p className="text-muted-foreground">
              Track your movie investments and returns
            </p>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            <div className="p-6 rounded-xl bg-card border border-border/50">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <DollarSign className="h-5 w-5 text-primary" />
                </div>
                <span className="text-sm text-muted-foreground">Total Invested</span>
              </div>
              <p className="text-2xl font-bold text-foreground">{formatCurrency(totalInvested)}</p>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border/50">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                  <PieChart className="h-5 w-5 text-muted-foreground" />
                </div>
                <span className="text-sm text-muted-foreground">Current Value</span>
              </div>
              <p className="text-2xl font-bold text-foreground">{formatCurrency(totalValue)}</p>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border/50">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10">
                  <TrendingUp className="h-5 w-5 text-green-500" />
                </div>
                <span className="text-sm text-muted-foreground">Total Return</span>
              </div>
              <p className="text-2xl font-bold text-green-500">+{totalReturn.toFixed(1)}%</p>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border/50">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <BarChart3 className="h-5 w-5 text-primary" />
                </div>
                <span className="text-sm text-muted-foreground">Total Profit</span>
              </div>
              <p className="text-2xl font-bold text-primary">{formatCurrency(totalProfit)}</p>
            </div>
          </div>

          {/* Investments List */}
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl font-semibold text-foreground">
                Your Investments
              </h2>
              <span className="text-sm text-muted-foreground">
                {userInvestments.length} active investments
              </span>
            </div>

            {userInvestments.map((investment) => {
              const movie = getMovieById(investment.movieId);
              if (!movie) return null;

              const isPositive = investment.returnPercentage >= 0;

              return (
                <Link
                  key={investment.id}
                  to={`/movie/${movie.id}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border/50 hover:border-primary/50 transition-all group"
                >
                  {/* Movie Poster */}
                  <div className="flex-shrink-0 w-16 h-24 rounded-lg overflow-hidden">
                    <img
                      src={movieImages[movie.id]}
                      alt={movie.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Movie Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-foreground group-hover:text-primary transition-colors mb-1">
                      {movie.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      {investment.shares} shares @ {formatCurrency(investment.purchasePrice / investment.shares)}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Film className="h-3.5 w-3.5" />
                      <span>{movie.genre.slice(0, 2).join(", ")}</span>
                    </div>
                  </div>

                  {/* Investment Values */}
                  <div className="text-right">
                    <p className="text-lg font-semibold text-foreground mb-1">
                      {formatCurrency(investment.currentValue)}
                    </p>
                    <div
                      className={`flex items-center justify-end gap-1 text-sm ${
                        isPositive ? "text-green-500" : "text-destructive"
                      }`}
                    >
                      {isPositive ? (
                        <TrendingUp className="h-4 w-4" />
                      ) : (
                        <TrendingDown className="h-4 w-4" />
                      )}
                      <span>
                        {isPositive ? "+" : ""}
                        {investment.returnPercentage}%
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {isPositive ? "+" : ""}
                      {formatCurrency(investment.currentValue - investment.purchasePrice)}
                    </p>
                  </div>

                  {/* Arrow */}
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                </Link>
              );
            })}
          </div>

          {/* Empty State CTA */}
          {userInvestments.length === 0 && (
            <div className="text-center py-16">
              <Film className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                No investments yet
              </h3>
              <p className="text-muted-foreground mb-6">
                Start building your portfolio by investing in exciting film projects
              </p>
              <Link to="/">
                <Button variant="gold">Discover Movies</Button>
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
