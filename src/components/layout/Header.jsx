// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { Film, Briefcase, TrendingUp, User, LogOut } from "lucide-react";
// import { useState } from "react";
// import { getCurrentUser } from "../../data/movies";

// const navLinks = [
//   { href: "/", label: "Discover", icon: Film },
//   { href: "/portfolio", label: "Portfolio", icon: Briefcase },
//   { href: "/market", label: "Market", icon: TrendingUp },
// ];

// const Header = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const currentUser = getCurrentUser();

//   const handleLogout = () => {
//     localStorage.removeItem('user');
//     navigate('/');
//     setMobileMenuOpen(false);
//   };

//   return (
//     <header className="header">
//       <div className="container">
//         <div className="header-content">
//           <Link to="/" className="logo">
//             <div className="logo-icon">
//               <Film className="h-5 w-5 text-white" />
//             </div>
//             <span className="logo-text">
//               CineVest
//             </span>
//           </Link>

//           <nav className="nav">
//             {navLinks.map((link) => {
//               const Icon = link.icon;
//               const isActive = location.pathname === link.href;
//               return (
//                 <Link key={link.href} to={link.href}>
//                   <button className={`nav-button ${isActive ? 'active' : ''}`}>
//                     <Icon className="h-4 w-4" />
//                     {link.label}
//                   </button>
//                 </Link>
//               );
//             })}
//           </nav>

//           <div className="flex items-center gap-3">
//             {currentUser ? (
//               <>
//                 <span className="text-sm text-slate-600" style={{display: 'none'}}>
//                   Welcome, {currentUser.fullName}
//                 </span>
//                 <button className="btn btn-outline" onClick={handleLogout}>
//                   <LogOut className="h-4 w-4" />
//                   <span>Sign Out</span>
//                 </button>
//               </>
//             ) : (
//               <>
//                 <Link to="/auth">
//                   <button className="btn btn-outline">
//                     <User className="h-4 w-4" />
//                     Sign In
//                   </button>
//                 </Link>
//                 <Link to="/auth?signup=true">
//                   <button className="btn btn-primary">
//                     Get Started
//                   </button>
//                 </Link>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;


import { Link, useLocation, useNavigate } from "react-router-dom";
import { Film, Briefcase, TrendingUp, User, LogOut } from "lucide-react";
import { useState } from "react";
import { getCurrentUser } from "@/data/movies";

const navLinks = [
  { href: "/", label: "Discover", icon: Film },
  { href: "/portfolio", label: "Portfolio", icon: Briefcase },
  { href: "/market", label: "Market", icon: TrendingUp },
];

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const currentUser = getCurrentUser();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
    setMobileMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo">
          <Film className="h-5 w-5 text-white" />
          <span>CineVest</span>
        </Link>

        <nav className="nav">
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link key={href} to={href}>
              <button className={`nav-button ${location.pathname === href ? "active" : ""}`}>
                <Icon className="h-4 w-4" />
                {label}
              </button>
            </Link>
          ))}
        </nav>

        {currentUser ? (
          <button className="btn btn-outline" onClick={handleLogout}>
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        ) : (
          <Link to="/auth">
            <button className="btn btn-primary">
              <User className="h-4 w-4" /> Sign In
            </button>
          </Link>
        )}
      </div>
    </header>
  );
}
