import { useState } from "react";
import { Link } from "react-router-dom";
import { formatCurrency } from "@/data/movies";
import { ChevronLeft, ChevronRight } from "lucide-react";

const MovieSlideshow = ({ movies }) => {
  const [currentIndex, setCurrentIndex] = useState(3); // Start with center position

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % movies.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + movies.length) % movies.length);
  };

  if (movies.length === 0) return null;

  const getSlidePosition = (index) => {
    const diff = (index - currentIndex + movies.length) % movies.length;
    const positions = {
      0: { transform: 'translateX(0%) scale(1)', zIndex: 30, opacity: 1 },
      1: { transform: 'translateX(85%) scale(0.8)', zIndex: 25, opacity: 0.8 },
      2: { transform: 'translateX(170%) scale(0.6)', zIndex: 20, opacity: 0.6 },
      3: { transform: 'translateX(255%) scale(0.4)', zIndex: 15, opacity: 0.4 },
      [movies.length - 1]: { transform: 'translateX(-85%) scale(0.8)', zIndex: 25, opacity: 0.8 },
      [movies.length - 2]: { transform: 'translateX(-170%) scale(0.6)', zIndex: 20, opacity: 0.6 },
      [movies.length - 3]: { transform: 'translateX(-255%) scale(0.4)', zIndex: 15, opacity: 0.4 },
    };
    return positions[diff] || { transform: 'translateX(340%) scale(0.2)', zIndex: 10, opacity: 0 };
  };

  return (
    <div className="standard-slideshow">
      <div className="standard-slideshow-container">
        {movies.slice(0, 10).map((movie, index) => {
          const position = getSlidePosition(index);
          return (
            <div
              key={movie.id}
              className="standard-slide"
              style={{
                transform: position.transform,
                zIndex: position.zIndex,
                opacity: position.opacity,
              }}
            >
              <div className="standard-slide-card">
                <img
                  src={movie.posterUrl}
                  alt={movie.title}
                  className="standard-slide-image"
                />
                {index === currentIndex && (
                  <div className="standard-slide-content">
                    <h3 className="standard-slide-title">{movie.title}</h3>
                    <div className="standard-slide-actions">
                      <Link to={`/movie/${movie.id}`}>
                        <button className="btn btn-primary">Invest</button>
                      </Link>
                      <Link to={`/movie/${movie.id}`}>
                        <button className="btn btn-outline">Movie Info</button>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <button onClick={prevSlide} className="standard-nav-btn standard-nav-left">
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button onClick={nextSlide} className="standard-nav-btn standard-nav-right">
        <ChevronRight className="h-6 w-6" />
      </button>

      <div className="standard-indicators">
        {movies.slice(0, 10).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`standard-indicator ${index === currentIndex ? 'active' : ''}`}
          />
        ))}
      </div>
    </div>
  );
};

export default MovieSlideshow;