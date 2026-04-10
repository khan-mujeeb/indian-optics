import { Link, useLocation } from "@tanstack/react-router";
import {
  Glasses,
  Home,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, isLoading, login, logout } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-subtle">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Branding */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-elevated group-hover:shadow-premium transition-smooth">
              <Glasses className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-foreground text-base tracking-tight">
                Indian Optics
              </span>
              <span className="text-muted-foreground text-[10px] font-body">
                Premium Eye Care
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            <Link
              to="/"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-body font-medium transition-smooth ${
                isActive("/")
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
              data-ocid="nav-home"
            >
              <Home className="w-3.5 h-3.5" />
              Home
            </Link>

            {isAuthenticated && (
              <Link
                to="/dashboard"
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-body font-medium transition-smooth ${
                  isActive("/dashboard")
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
                data-ocid="nav-dashboard"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                Dashboard
              </Link>
            )}

            {isAuthenticated ? (
              <button
                type="button"
                onClick={logout}
                className="flex items-center gap-1.5 ml-2 px-4 py-1.5 rounded-lg text-sm font-body font-medium text-destructive border border-destructive/30 hover:bg-destructive/10 transition-smooth"
                data-ocid="nav-logout"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            ) : (
              <button
                type="button"
                onClick={login}
                disabled={isLoading}
                className="flex items-center gap-1.5 ml-2 px-4 py-2 rounded-lg text-sm font-body font-semibold gradient-primary text-primary-foreground shadow-elevated hover:shadow-premium hover:opacity-90 transition-smooth disabled:opacity-60 disabled:cursor-not-allowed"
                data-ocid="nav-login"
              >
                <LogIn className="w-3.5 h-3.5" />
                {isLoading ? "Signing in…" : "Admin Login"}
              </button>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-muted-foreground hover:bg-muted transition-smooth"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-card px-4 pb-4 pt-2 space-y-1">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-body font-medium transition-smooth ${
              isActive("/")
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
            data-ocid="nav-mobile-home"
          >
            <Home className="w-4 h-4" />
            Home
          </Link>

          {isAuthenticated && (
            <Link
              to="/dashboard"
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-body font-medium transition-smooth ${
                isActive("/dashboard")
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
              data-ocid="nav-mobile-dashboard"
            >
              <LayoutDashboard className="w-4 h-4" />
              Dashboard
            </Link>
          )}

          <div className="pt-2">
            {isAuthenticated ? (
              <button
                type="button"
                onClick={() => {
                  logout();
                  setIsOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-body font-medium text-destructive border border-destructive/30 hover:bg-destructive/10 transition-smooth"
                data-ocid="nav-mobile-logout"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  login();
                  setIsOpen(false);
                }}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-body font-semibold gradient-primary text-primary-foreground shadow-elevated transition-smooth disabled:opacity-60"
                data-ocid="nav-mobile-login"
              >
                <LogIn className="w-4 h-4" />
                {isLoading ? "Signing in…" : "Admin Login"}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
