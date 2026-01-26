// import Header from "../components/layout/Header";
// import MovieGrid from "../components/movies/MovieGrid";
// import MovieSlideshow from "../components/movies/MovieSlideshow";
// import { transformApiMovieToMovie, getCurrentUser } from "../data/movies";
// import { getHomePageMovies, getUserHoldings } from "../services/api";
// import { Search, Filter, TrendingUp, Film, Users, DollarSign, ChevronDown, Check } from "lucide-react";
// import { useState, useEffect, useRef } from "react";
// import { useQuery } from "@tanstack/react-query";

// const FilterDropdown = ({ selectedFilters, setSelectedFilters }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const dropdownRef = useRef(null);

//   const filterOptions = [
//     { id: 'movie', label: 'Movies' },
//     { id: 'series', label: 'Web Series' },
//     { id: 'documentary', label: 'Documentaries' },
//     { id: 'short', label: 'Short Films' },
//     { id: 'pre-release', label: 'Pre-Release Events' },
//     { id: 'audio-launch', label: 'Audio Launches' },
//     { id: 'trailer-launch', label: 'Trailer Launch Events' },
//   ];

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setIsOpen(false);
//       }
//     };
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, []);

//   const toggleFilter = (filterId) => {
//     setSelectedFilters(prev => 
//       prev.includes(filterId) 
//         ? prev.filter(id => id !== filterId)
//         : [...prev, filterId]
//     );
//   };

//   return (
//     <div className="filter-dropdown" ref={dropdownRef}>
//       <button 
//         className="filter-button" 
//         onClick={() => setIsOpen(!isOpen)}
//       >
//         <Filter style={{height: '1rem', width: '1rem'}} />
//         Content Type
//         <ChevronDown style={{height: '1rem', width: '1rem'}} />
//       </button>
      
//       {isOpen && (
//         <div className="filter-dropdown-content">
//           {filterOptions.map(option => (
//             <div 
//               key={option.id}
//               className={`filter-option ${selectedFilters.includes(option.id) ? 'active' : ''}`}
//               onClick={() => toggleFilter(option.id)}
//             >
//               <div className={`filter-checkbox ${selectedFilters.includes(option.id) ? 'checked' : ''}`}>
//                 {selectedFilters.includes(option.id) && (
//                   <Check className="filter-checkmark" />
//                 )}
//               </div>
//               {option.label}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default function Index() {
//   const [searchQuery, setSearchQuery] = useState("");
//   const [displayMovies, setDisplayMovies] = useState([]);
//   const [selectedFilters, setSelectedFilters] = useState([]);
//   const currentUser = getCurrentUser();
  
//   const { data: apiMovies } = useQuery({
//     queryKey: ['homeMovies', searchQuery, selectedFilters],
//     queryFn: () => getHomePageMovies(searchQuery, 0, 24),
//     staleTime: 5 * 60 * 1000,
//   });

//   const { data: userHoldings } = useQuery({
//     queryKey: ['userHoldings', currentUser?.id],
//     queryFn: () => currentUser ? getUserHoldings(currentUser.id.toString()) : Promise.resolve([]),
//     enabled: !!currentUser,
//     staleTime: 5 * 60 * 1000,
//   });

//   useEffect(() => {
//     if (apiMovies && apiMovies.length > 0) {
//       let transformedMovies = apiMovies.map(transformApiMovieToMovie);
      
//       // Apply type filters
//       if (selectedFilters.length > 0) {
//         transformedMovies = transformedMovies.filter(movie => {
//           const movieType = apiMovies.find(api => api.id.toString() === movie.id)?.type?.toLowerCase();
//           return selectedFilters.some(filter => {
//             switch(filter) {
//               case 'movie': return movieType === 'movie';
//               case 'series': return movieType === 'series';
//               case 'documentary': return movieType === 'documentary';
//               case 'short': return movieType === 'short';
//               case 'pre-release': return movieType === 'pre-release event';
//               case 'audio-launch': return movieType === 'audio launch';
//               case 'trailer-launch': return movieType === 'trailer launch';
//               default: return false;
//             }
//           });
//         });
//       }
      
//       setDisplayMovies(transformedMovies);
//     }
//   }, [apiMovies, selectedFilters]);
  
//   const slideshowMovies = displayMovies.slice(0, 11);
//   const totalInvestment = userHoldings?.reduce((acc, holding) => acc + holding.investedAmount, 0) || 0;
//   const activeProjects = displayMovies.length;

//   return (
//     <div className="page">
//       <Header />
      
//       <main style={{paddingTop: '5rem'}}>
//         <section className="hero-section">
//           <div className="container">
//             <div style={{textAlign: 'center', maxWidth: '64rem', margin: '0 auto 2rem'}}>
//               <h1 className="hero-title">
//                 Invest in the{" "}
//                 <span className="hero-gradient">
//                   Future of Cinema
//                 </span>
//               </h1>
//             </div>

//             {currentUser && (
//               <div className="flex gap-4 justify-center mb-8" style={{maxWidth: '64rem', margin: '0 auto 2rem'}}>
//                 <div className="stat-card flex-1">
//                   <div className="stat-header">
//                     <div className="stat-icon bg-indigo-100">
//                       <DollarSign className="h-6 w-6 text-indigo-600" />
//                     </div>
//                     <span className="text-slate-600 font-medium">Total Investment</span>
//                   </div>
//                   <p className="stat-value">${totalInvestment.toLocaleString()}</p>
//                 </div>

//                 <div className="stat-card flex-1">
//                   <div className="stat-header">
//                     <div className="stat-icon bg-slate-100">
//                       <Film className="h-6 w-6 text-slate-600" />
//                     </div>
//                     <span className="text-slate-600 font-medium">Active Projects</span>
//                   </div>
//                   <p className="stat-value">{activeProjects}</p>
//                 </div>

//                 <div className="stat-card flex-1">
//                   <div className="stat-header">
//                     <div className="stat-icon bg-emerald-100">
//                       <Users className="h-6 w-6 text-emerald-600" />
//                     </div>
//                     <span className="text-slate-600 font-medium">Investors</span>
//                   </div>
//                   <p className="stat-value">2,847</p>
//                 </div>

//                 <div className="stat-card flex-1">
//                   <div className="stat-header">
//                     <div className="stat-icon bg-orange-100">
//                       <TrendingUp className="h-6 w-6 text-orange-600" />
//                     </div>
//                     <span className="text-slate-600 font-medium">Avg Returns</span>
//                   </div>
//                   <p className="stat-value">18.5%</p>
//                 </div>
//               </div>
//             )}

//             <div className="search-filter-container">
//               <div className="search-wrapper">
//                 <Search className="search-icon" />
//                 <input
//                   type="text"
//                   placeholder="Search movies, genres, directors..."
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   className="search-input"
//                 />
//               </div>
//               <FilterDropdown selectedFilters={selectedFilters} setSelectedFilters={setSelectedFilters} />
//             </div>
//           </div>
//         </section>

//         <div className="container">
//           <div className="section-divider" />
//         </div>

//         {slideshowMovies.length > 0 && (
//           <section className="container" style={{marginBottom: '5rem'}}>
//             <MovieSlideshow movies={slideshowMovies} />
//           </section>
//         )}

//         <div className="container">
//           <div className="section-divider" />
//         </div>

//         <section className="container" style={{paddingBottom: '8rem'}}>
//           <MovieGrid
//             movies={displayMovies}
//             title="Investment Marketplace"
//             subtitle="Explore our complete portfolio of film investment opportunities"
//           />
//         </section>
//       </main>

//       <footer className="footer">
//         <div className="container">
//           <div className="footer-content">
//             <div className="footer-section">
//               <div className="footer-logo">
//                 <div style={{height: '2.5rem', width: '2.5rem', backgroundColor: '#6366f1', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
//                   <Film style={{height: '1.5rem', width: '1.5rem', color: 'white'}} />
//                 </div>
//                 <span style={{fontSize: '1.5rem', fontWeight: '700', color: '#0f172a'}}>CineVest</span>
//               </div>
//               <p className="footer-description">
//                 The premier platform for film investment opportunities. Connect with filmmakers, invest in promising projects, and be part of the entertainment industry's future.
//               </p>
//             </div>
            
//             <div className="footer-section">
//               <h4 className="footer-title">Platform</h4>
//               <ul className="footer-links">
//                 <li><a href="#">Browse Movies</a></li>
//                 <li><a href="#">Investment Guide</a></li>
//                 <li><a href="#">Portfolio Tracker</a></li>
//                 <li><a href="#">Market Analytics</a></li>
//               </ul>
//             </div>
            
//             <div className="footer-section">
//               <h4 className="footer-title">Company</h4>
//               <ul className="footer-links">
//                 <li><a href="#">About Us</a></li>
//                 <li><a href="#">Careers</a></li>
//                 <li><a href="#">Press</a></li>
//                 <li><a href="#">Contact</a></li>
//               </ul>
//             </div>
            
//             <div className="footer-section">
//               <h4 className="footer-title">Legal</h4>
//               <ul className="footer-links">
//                 <li><a href="#">Terms of Service</a></li>
//                 <li><a href="#">Privacy Policy</a></li>
//                 <li><a href="#">Risk Disclosure</a></li>
//                 <li><a href="#">Investor Protection</a></li>
//               </ul>
//             </div>
//           </div>
          
//           <div className="footer-bottom">
//             <p className="footer-copyright">
//               © 2024 CineVest. All rights reserved. Securities offered through CineVest Securities LLC, member FINRA/SIPC.
//             </p>
//             <div className="footer-social">
//               <span style={{fontSize: '0.875rem', color: '#64748b'}}>Follow us:</span>
//               <div style={{display: 'flex', gap: '1rem'}}>
//                 <a href="#" style={{color: '#64748b', fontSize: '0.875rem'}}>Twitter</a>
//                 <a href="#" style={{color: '#64748b', fontSize: '0.875rem'}}>LinkedIn</a>
//                 <a href="#" style={{color: '#64748b', fontSize: '0.875rem'}}>Instagram</a>
//               </div>
//             </div>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }



import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

import Header from "@/components/layout/Header";
import MovieGrid from "@/components/movies/MovieGrid";
import MovieSlideshow from "@/components/movies/MovieSlideshow";

import { transformApiMovieToMovie, getCurrentUser } from "@/data/movies";
import { getHomePageMovies, getUserHoldings } from "@/services/api";

export default function Index() {
  const [searchQuery, setSearchQuery] = useState("");
  const [displayMovies, setDisplayMovies] = useState([]);
  const currentUser = getCurrentUser();

  const { data: apiMovies = [] } = useQuery({
    queryKey: ["homeMovies", searchQuery],
    queryFn: () => getHomePageMovies(searchQuery),
  });

  const { data: userHoldings = [] } = useQuery({
    queryKey: ["userHoldings", currentUser?.id],
    queryFn: () => getUserHoldings(currentUser.id),
    enabled: !!currentUser,
  });

  useEffect(() => {
    setDisplayMovies(apiMovies.map(transformApiMovieToMovie));
  }, [apiMovies]);

  return (
    <div className="page">
      <Header />
      <MovieSlideshow movies={displayMovies.slice(0, 10)} />
      <MovieGrid movies={displayMovies} />
    </div>
  );
}
