import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { getMovieById, formatCurrency, formatNumber } from "@/data/movies";
import {
  ArrowLeft,
  TrendingUp,
  Calendar,
  Users,
  DollarSign,
  Film,
  Clock,
  Star,
  Plus,
  Minus,
} from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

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

export default function MovieDetails() {
  const { id } = useParams<{ id: string }>();
  const movie = getMovieById(id || "");
  const [shares, setShares] = useState(1);
  const { toast } = useToast();

  if (!movie) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-display font-bold text-foreground mb-4">
            Movie not found
          </h1>
          <Link to="/">
            <Button variant="gold">Return to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const totalInvestment = shares * movie.sharePrice;
  const maxShares = Math.floor(movie.maxInvestment / movie.sharePrice);

  const handleInvest = () => {
    toast({
      title: "Investment Successful!",
      description: `You've invested ${formatCurrency(totalInvestment)} in ${movie.title}`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        {/* Hero Background */}
        <div className="relative h-[50vh] sm:h-[60vh] overflow-hidden">
          <img
            src={movieImages[movie.id]}
            alt={movie.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
          
          {/* Back Button */}
          <div className="absolute top-6 left-0 right-0 container mx-auto px-4 sm:px-6 lg:px-8">
            <Link to="/">
              <Button variant="outline" size="sm" className="gap-2 bg-background/50 backdrop-blur-sm">
                <ArrowLeft className="h-4 w-4" />
                Back to Discover
              </Button>
            </Link>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative pb-24">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Movie Info */}
            <div className="lg:col-span-2 space-y-8">
              {/* Title Section */}
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <Badge className="bg-primary/20 text-primary border-primary/30 uppercase tracking-wider">
                    {movie.status}
                  </Badge>
                  {movie.genre.map((g) => (
                    <Badge key={g} variant="outline" className="uppercase tracking-wider">
                      {g}
                    </Badge>
                  ))}
                </div>
                
                <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-3 leading-tight">
                  {movie.title}
                </h1>
                
                <p className="text-xl text-muted-foreground italic mb-6">
                  "{movie.tagline}"
                </p>

                <p className="text-secondary-foreground text-lg leading-relaxed">
                  {movie.description}
                </p>
              </div>

              {/* Credits */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl bg-card border border-border/50">
                  <h3 className="text-sm uppercase tracking-wider text-muted-foreground mb-3">
                    Director
                  </h3>
                  <p className="text-lg font-medium text-foreground">{movie.director}</p>
                </div>
                <div className="p-6 rounded-xl bg-card border border-border/50">
                  <h3 className="text-sm uppercase tracking-wider text-muted-foreground mb-3">
                    Main Cast
                  </h3>
                  <p className="text-lg font-medium text-foreground">
                    {movie.cast.slice(0, 3).join(", ")}
                  </p>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-card border border-border/50 text-center">
                  <DollarSign className="h-6 w-6 text-primary mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground mb-1">Budget</p>
                  <p className="font-semibold text-foreground">{formatCurrency(movie.budget)}</p>
                </div>
                <div className="p-4 rounded-xl bg-card border border-border/50 text-center">
                  <TrendingUp className="h-6 w-6 text-primary mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground mb-1">Expected Return</p>
                  <p className="font-semibold text-primary">+{movie.expectedReturn}%</p>
                </div>
                <div className="p-4 rounded-xl bg-card border border-border/50 text-center">
                  <Users className="h-6 w-6 text-muted-foreground mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground mb-1">Available Shares</p>
                  <p className="font-semibold text-foreground">{formatNumber(movie.availableShares)}</p>
                </div>
                <div className="p-4 rounded-xl bg-card border border-border/50 text-center">
                  <Calendar className="h-6 w-6 text-muted-foreground mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground mb-1">Release</p>
                  <p className="font-semibold text-foreground">
                    {new Date(movie.releaseDate).toLocaleDateString("en-US", {
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>

              {/* Funding Progress */}
              <div className="p-6 rounded-xl bg-card border border-border/50">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium text-foreground">Funding Progress</h3>
                  <span className="text-lg font-bold text-primary">{movie.fundingProgress}%</span>
                </div>
                <div className="h-3 rounded-full bg-secondary overflow-hidden mb-3">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-gold-light transition-all duration-500"
                    style={{ width: `${movie.fundingProgress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    {formatCurrency(movie.budget * (movie.fundingProgress / 100))} raised
                  </span>
                  <span className="text-muted-foreground">
                    Goal: {formatCurrency(movie.budget)}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column - Investment Card */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 p-6 rounded-2xl bg-card border border-border/50 shadow-elevated">
                <h3 className="font-display text-xl font-semibold text-foreground mb-6">
                  Invest in This Film
                </h3>

                {/* Share Price */}
                <div className="p-4 rounded-xl bg-secondary/50 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Share Price</span>
                    <span className="text-2xl font-bold text-foreground">
                      {formatCurrency(movie.sharePrice)}
                    </span>
                  </div>
                </div>

                {/* Shares Selector */}
                <div className="mb-6">
                  <label className="text-sm text-muted-foreground mb-2 block">
                    Number of Shares
                  </label>
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setShares(Math.max(1, shares - 1))}
                      disabled={shares <= 1}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <Input
                      type="number"
                      value={shares}
                      onChange={(e) =>
                        setShares(Math.min(maxShares, Math.max(1, parseInt(e.target.value) || 1)))
                      }
                      className="text-center text-lg font-semibold"
                      min={1}
                      max={maxShares}
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setShares(Math.min(maxShares, shares + 1))}
                      disabled={shares >= maxShares}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Max {maxShares} shares ({formatCurrency(movie.maxInvestment)} limit)
                  </p>
                </div>

                {/* Quick Amounts */}
                <div className="grid grid-cols-4 gap-2 mb-6">
                  {[1, 5, 10, 25].map((amount) => (
                    <Button
                      key={amount}
                      variant={shares === amount ? "default" : "outline"}
                      size="sm"
                      onClick={() => setShares(Math.min(amount, maxShares))}
                      disabled={amount > maxShares}
                    >
                      {amount}
                    </Button>
                  ))}
                </div>

                {/* Investment Summary */}
                <div className="space-y-3 mb-6 pb-6 border-b border-border/50">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Shares</span>
                    <span className="text-foreground">{shares}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Price per Share</span>
                    <span className="text-foreground">{formatCurrency(movie.sharePrice)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Expected Return</span>
                    <span className="text-primary">+{movie.expectedReturn}%</span>
                  </div>
                </div>

                {/* Total */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-lg font-medium text-foreground">Total Investment</span>
                  <span className="text-2xl font-bold text-gradient-gold">
                    {formatCurrency(totalInvestment)}
                  </span>
                </div>

                {/* CTA */}
                <Button
                  variant="gold"
                  size="xl"
                  className="w-full"
                  onClick={handleInvest}
                >
                  Invest Now
                </Button>

                <p className="text-xs text-center text-muted-foreground mt-4">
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
