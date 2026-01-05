import { Link } from "react-router-dom";
import { Movie, formatCurrency, formatNumber } from "@/data/movies";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Calendar, Users, DollarSign, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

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

interface FeaturedMovieProps {
  movie: Movie;
}

export function FeaturedMovie({ movie }: FeaturedMovieProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-card to-cinema-dark border border-border/50">
      <div className="grid lg:grid-cols-2 gap-0">
        {/* Image Section */}
        <div className="relative aspect-[4/5] lg:aspect-auto overflow-hidden">
          <img
            src={movieImages[movie.id]}
            alt={movie.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-card lg:bg-gradient-to-r" />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent lg:hidden" />
        </div>

        {/* Content Section */}
        <div className="relative p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
          {/* Badge */}
          <div className="flex items-center gap-3 mb-4">
            <Badge className="bg-primary/20 text-primary border-primary/30 uppercase tracking-wider">
              Featured
            </Badge>
            <Badge variant="outline" className="uppercase tracking-wider">
              {movie.status}
            </Badge>
          </div>

          {/* Genre */}
          <div className="flex flex-wrap gap-2 mb-3">
            {movie.genre.map((g) => (
              <span
                key={g}
                className="text-xs uppercase tracking-widest text-muted-foreground"
              >
                {g}
              </span>
            ))}
          </div>

          {/* Title */}
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-2 leading-tight">
            {movie.title}
          </h2>

          {/* Tagline */}
          <p className="text-lg text-muted-foreground italic mb-4">
            "{movie.tagline}"
          </p>

          {/* Description */}
          <p className="text-secondary-foreground mb-6 line-clamp-3">
            {movie.description}
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
                <TrendingUp className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Expected Return</p>
                <p className="font-semibold text-primary">+{movie.expectedReturn}%</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <DollarSign className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Share Price</p>
                <p className="font-semibold text-foreground">{formatCurrency(movie.sharePrice)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <Users className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Available Shares</p>
                <p className="font-semibold text-foreground">{formatNumber(movie.availableShares)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <Calendar className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Release Date</p>
                <p className="font-semibold text-foreground">
                  {new Date(movie.releaseDate).toLocaleDateString("en-US", {
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
          </div>

          {/* Progress */}
          <div className="mb-6">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-muted-foreground">Funding Progress</span>
              <span className="font-semibold text-foreground">{movie.fundingProgress}%</span>
            </div>
            <div className="h-2 rounded-full bg-secondary overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary to-gold-light transition-all duration-500"
                style={{ width: `${movie.fundingProgress}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {formatCurrency(movie.budget * (movie.fundingProgress / 100))} raised of {formatCurrency(movie.budget)} goal
            </p>
          </div>

          {/* CTA */}
          <Link to={`/movie/${movie.id}`}>
            <Button variant="gold" size="lg" className="w-full sm:w-auto">
              Invest Now
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
