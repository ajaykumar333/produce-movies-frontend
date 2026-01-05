import { Link } from "react-router-dom";
import { Movie, formatCurrency } from "@/data/movies";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Clock, Film } from "lucide-react";
import { cn } from "@/lib/utils";

// Import movie images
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

interface MovieCardProps {
  movie: Movie;
  index?: number;
}

const statusColors: Record<Movie["status"], string> = {
  funding: "bg-primary/20 text-primary border-primary/30",
  production: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  "post-production": "bg-purple-500/20 text-purple-400 border-purple-500/30",
  released: "bg-green-500/20 text-green-400 border-green-500/30",
};

export function MovieCard({ movie, index = 0 }: MovieCardProps) {
  return (
    <Link
      to={`/movie/${movie.id}`}
      className="group relative block overflow-hidden rounded-xl bg-card border border-border/50 transition-all duration-500 hover:border-primary/50 hover:shadow-elevated"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Poster Image */}
      <div className="relative aspect-[2/3] overflow-hidden">
        <img
          src={movieImages[movie.id]}
          alt={movie.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80" />
        
        {/* Status Badge */}
        <div className="absolute top-3 left-3">
          <Badge
            variant="outline"
            className={cn("text-xs uppercase tracking-wider", statusColors[movie.status])}
          >
            {movie.status.replace("-", " ")}
          </Badge>
        </div>

        {/* Expected Return */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-background/80 backdrop-blur-sm px-2.5 py-1">
          <TrendingUp className="h-3.5 w-3.5 text-primary" />
          <span className="text-xs font-semibold text-primary">
            +{movie.expectedReturn}%
          </span>
        </div>

        {/* Content Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          {/* Genre Tags */}
          <div className="flex flex-wrap gap-1.5 mb-2">
            {movie.genre.slice(0, 2).map((g) => (
              <span
                key={g}
                className="text-[10px] uppercase tracking-wider text-muted-foreground"
              >
                {g}
              </span>
            ))}
          </div>

          {/* Title */}
          <h3 className="font-display text-lg font-semibold text-foreground leading-tight mb-1 group-hover:text-primary transition-colors">
            {movie.title}
          </h3>

          {/* Tagline */}
          <p className="text-xs text-muted-foreground line-clamp-1 mb-3">
            {movie.tagline}
          </p>

          {/* Progress Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Funding Progress</span>
              <span className="font-medium text-foreground">{movie.fundingProgress}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary to-gold-light transition-all duration-500"
                style={{ width: `${movie.fundingProgress}%` }}
              />
            </div>
          </div>

          {/* Footer Stats */}
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/30">
            <div className="flex items-center gap-1.5">
              <Film className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                {formatCurrency(movie.sharePrice)}/share
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                {new Date(movie.releaseDate).toLocaleDateString("en-US", {
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
