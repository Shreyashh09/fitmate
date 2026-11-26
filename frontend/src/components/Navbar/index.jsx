import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Activity,
  Menu,
  X,
  LogOut,
  UserRound,
  Dumbbell,
  Leaf,
  Flame,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const close = () => setOpen(false);
  const handleLogout = async () => {
    try {
      await logout();
      close();
      navigate("/login");
    } catch {
      setError("Could not sign out. Please try again.");
    }
  };
  return (
    <header className="site-nav">
      <nav className="site-nav-inner" aria-label="Main navigation">
        <Link to="/" className="brand" onClick={close}>
          <span className="brand-mark">
            <Activity size={23} strokeWidth={2.5} />
          </span>
          fitmate<span className="brand-period">.</span>
        </Link>
        <div className="desktop-navigation">
          {currentUser ? (
            <>
              <NavLink to="/workout">
                <Dumbbell size={16} />
                Workouts
              </NavLink>
              <NavLink to="/dietplan">
                <Leaf size={16} />
                Nutrition
              </NavLink>
              <NavLink to="/calorie-tracker">
                <Flame size={16} />
                Calorie tracker
              </NavLink>
            </>
          ) : (
            <>
              <a href="/#how-it-works">How it works</a>
              <Link to="/login">Your workspace</Link>
            </>
          )}
        </div>
        <div className="nav-account">
          {currentUser ? (
            <>
              <NavLink
                className="nav-profile"
                to="/profile"
                aria-label="Your profile"
              >
                <UserRound size={18} />
                <span>My profile</span>
              </NavLink>
              <button
                className="icon-button"
                onClick={handleLogout}
                aria-label="Sign out"
              >
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <>
              <Link className="nav-login" to="/login">
                Log in
              </Link>
              <Link className="button-primary" to="/signup">
                Get started
              </Link>
            </>
          )}
        </div>
        <button
          className="mobile-toggle icon-button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
        {open && (
          <div className="mobile-navigation" id="mobile-navigation">
            {currentUser ? (
              <>
                <NavLink to="/workout" onClick={close}>
                  Workouts
                </NavLink>
                <NavLink to="/dietplan" onClick={close}>
                  Nutrition
                </NavLink>
                <NavLink to="/calorie-tracker" onClick={close}>
                  Calorie tracker
                </NavLink>
                <NavLink to="/profile" onClick={close}>
                  My profile
                </NavLink>
                <button className="text-button" onClick={handleLogout}>
                  Sign out
                </button>
              </>
            ) : (
              <>
                <a href="/#how-it-works" onClick={close}>
                  How it works
                </a>
                <Link to="/login" onClick={close}>
                  Log in
                </Link>
                <Link to="/signup" onClick={close}>
                  Get started
                </Link>
              </>
            )}
          </div>
        )}
      </nav>
      {error && (
        <p className="nav-error" role="alert">
          {error}
        </p>
      )}
    </header>
  );
}
