import { Link } from "react-router-dom";
import { formatCurrency } from "@/data/movies";
import { TrendingUp, Clock, Film } from "lucide-react";

const MovieCard = ({ movie, index = 0 }) => {
  return (
    <Link
      to={`/movie/${movie.id}`}
      className="movie-card group"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="movie-poster">
        <img
          src={movie.posterUrl || '/placeholder.svg'}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover-scale"
        />
        
        <div className="movie-overlay" />
        
        <div className="movie-badge">
          {movie.status?.replace("-", " ") || 'Available'}
        </div>

        <div className="movie-return">
          <TrendingUp className="h-4 w-4 text-emerald-600" />
          <span className="movie-return-text">
            +{Number(movie.expectedReturn || 0).toFixed(2)}%
          </span>
        </div>

        <div className="movie-content">
          <div className="flex flex-wrap gap-2 mb-3">
            {(movie.genre || []).slice(0, 2).map((g) => (
              <span
                key={g}
                className="text-xs text-slate-600 bg-white px-2 py-1 rounded-full"
                style={{ backgroundColor: 'rgba(255, 255, 255, 0.8)' }}
              >
                {g}
              </span>
            ))}
          </div>

          <h3 className="movie-title">
            {movie.title}
          </h3>

          <p className="movie-tagline line-clamp-1">
            {movie.tagline || movie.plot}
          </p>

          <div className="movie-progress">
            <div className="movie-progress-header">
              <span className="text-slate-600">Funding Progress</span>
              <span className="font-semibold text-slate-900">{movie.fundingProgress || 0}%</span>
            </div>
            <div className="movie-progress-bar">
              <div
                className="movie-progress-fill"
                style={{ width: `${movie.fundingProgress || 0}%` }}
              />
            </div>
          </div>

          <div className="movie-footer">
            <div className="flex items-center gap-2">
              <Film className="h-4 w-4 text-slate-600" />
              <span className="text-sm text-slate-700 font-medium">
                {formatCurrency(movie.sharePrice || 0)}/share
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-slate-600" />
              <span className="text-sm text-slate-700">
                {movie.releaseDate ? new Date(movie.releaseDate).toLocaleDateString("en-US", {
                  month: "short",
                  year: "numeric",
                }) : 'TBA'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
