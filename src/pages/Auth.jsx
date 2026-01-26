import { useState } from "react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import { Film, Mail, Lock, User, ArrowLeft } from "lucide-react";
import { loginUser, signupUser } from "../services/api";

export default function Auth() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const isSignup = searchParams.get("signup") === "true";
  const [mode, setMode] = useState(isSignup ? "signup" : "login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = { toast: (msg) => console.log(msg) }; // Simple toast replacement

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      if (mode === "login") {
        const response = await loginUser(email, password);
        // Store user data in localStorage
        localStorage.setItem('user', JSON.stringify(response));
        toast({
          title: "Welcome back!",
          description: "You've successfully logged in.",
        });
        navigate('/');
      } else {
        await signupUser({
          fullName: name,
          email,
          password
        });
        toast({
          title: "Account created!",
          description: "Your account has been created successfully. Please log in.",
        });
        setMode('login');
        setName('');
        setPassword('');
      }
    } catch (error) {
      toast({
        title: mode === "login" ? "Login Failed" : "Signup Failed",
        description: error instanceof Error ? error.message : "An error occurred",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      {/* Left Side - Branding */}
      <div className="auth-left">
        <div className="auth-left-content">
          <Link to="/" className="auth-logo">
            <div className="auth-logo-icon">
              <Film className="h-6 w-6 text-white" />
            </div>
            <span className="auth-logo-text">
              CineVest
            </span>
          </Link>

          <h1 className="auth-hero-title">
            Invest in the{" "}
            <span className="hero-gradient">
              Future of Film
            </span>
          </h1>
          
          <p className="auth-hero-subtitle">
            Join thousands of investors who are shaping the entertainment industry, one film at a time.
          </p>

          <div className="auth-stats">
            <div className="auth-stat">
              <p className="auth-stat-value">$47M+</p>
              <p className="auth-stat-label">Total Invested</p>
            </div>
            <div className="auth-stat">
              <p className="auth-stat-value">12K+</p>
              <p className="auth-stat-label">Investors</p>
            </div>
            <div className="auth-stat">
              <p className="auth-stat-value primary">22%</p>
              <p className="auth-stat-label">Avg. Return</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="auth-right">
        <div className="auth-form-container">
          <div className="auth-form-header">
            <h2 className="auth-form-title">
              {mode === "login" ? "Welcome back" : "Create your account"}
            </h2>
            <p className="auth-form-subtitle">
              {mode === "login" 
                ? "Sign in to access your portfolio" 
                : "Start investing in movies today"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {mode === "signup" && (
              <div className="auth-form-group">
                <label htmlFor="name" className="auth-form-label">Full Name</label>
                <div className="auth-input-wrapper">
                  <User className="auth-input-icon h-5 w-5" />
                  <input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="auth-input"
                    required
                  />
                </div>
              </div>
            )}

            <div className="auth-form-group">
              <label htmlFor="email" className="auth-form-label">Email</label>
              <div className="auth-input-wrapper">
                <Mail className="auth-input-icon h-5 w-5" />
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="auth-input"
                  required
                />
              </div>
            </div>

            <div className="auth-form-group">
              <label htmlFor="password" className="auth-form-label">Password</label>
              <div className="auth-input-wrapper">
                <Lock className="auth-input-icon h-5 w-5" />
                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="auth-input"
                  required
                />
              </div>
            </div>

            {mode === "login" && (
              <div className="auth-forgot-password">
                <button type="button" className="auth-forgot-link">
                  Forgot password?
                </button>
              </div>
            )}

            <button type="submit" className="auth-submit-btn" disabled={isLoading}>
              {isLoading ? "Processing..." : (mode === "login" ? "Sign In" : "Create Account")}
            </button>
          </form>

          <div className="auth-toggle">
            <p className="auth-toggle-text">
              {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
              <button
                type="button"
                onClick={() => setMode(mode === "login" ? "signup" : "login")}
                className="auth-toggle-link"
              >
                {mode === "login" ? "Sign up" : "Sign in"}
              </button>
            </p>
          </div>

          <p className="auth-terms">
            By continuing, you agree to our{" "}
            <a href="#">Terms of Service</a>
            {" "}and{" "}
            <a href="#">Privacy Policy</a>
          </p>
        </div>
      </div>
    </div>
  );
}
