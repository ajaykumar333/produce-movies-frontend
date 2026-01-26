import MovieCard from "./MovieCard";

const MovieGrid = ({ movies, title, subtitle }) => {
  return (
    <section className="py-8">
      {(title || subtitle) && (
        <div className="mb-8">
          {title && (
            <h2 className="text-2xl sm-text-3xl font-semibold text-slate-900 mb-2">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-slate-600 max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
      )}
      
      <div className="movie-grid">
        {movies.map((movie, index) => (
          <MovieCard key={movie.id} movie={movie} index={index} />
        ))}
      </div>
    </section>
  );
};

export default MovieGrid;
