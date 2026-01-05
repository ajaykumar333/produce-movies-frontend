import { Header } from "@/components/layout/Header";
import { MovieGrid } from "@/components/movies/MovieGrid";
import { FeaturedMovie } from "@/components/movies/FeaturedMovie";
import { movies } from "@/data/movies";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, TrendingUp, Film, Users, DollarSign } from "lucide-react";
import { useState } from "react";

const stats = [
  { label: "Total Investments", value: "$47.8M", icon: DollarSign },
  { label: "Active Projects", value: "24", icon: Film },
  { label: "Investors", value: "12,847", icon: Users },
  { label: "Avg. Return", value: "+22.4%", icon: TrendingUp },
];

export default function Index() {
  const [searchQuery, setSearchQuery] = useState("");
  
  const featuredMovie = movies.find(m => m.id === "4") || movies[0];
  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    movie.genre.some(g => g.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative py-16 sm:py-24 overflow-hidden">
          {/* Background Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold-light/5 rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
            {/* Hero Content */}
            <div className="text-center max-w-4xl mx-auto mb-12">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight">
                Invest in the{" "}
                <span className="text-gradient-gold">Magic of Cinema</span>
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
                Own a piece of Hollywood. Discover, invest, and earn returns from the world's most exciting film productions.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="flex items-center gap-3 p-4 rounded-xl bg-card/50 border border-border/50 backdrop-blur-sm"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-xl font-bold text-foreground">{stat.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Search Bar */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search movies, genres..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 bg-card border-border/50 focus:border-primary"
                />
              </div>
              <Button variant="outline" size="lg" className="gap-2">
                <Filter className="h-4 w-4" />
                Filters
              </Button>
            </div>
          </div>
        </section>

        {/* Featured Movie */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <FeaturedMovie movie={featuredMovie} />
        </section>

        {/* Movie Grid */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 pb-24">
          <MovieGrid
            movies={filteredMovies}
            title="Discover Opportunities"
            subtitle="Browse our curated selection of film investments with high potential returns"
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Film className="h-5 w-5 text-primary" />
              <span className="font-display text-lg font-semibold text-foreground">
                CineVest
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2026 CineVest. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
