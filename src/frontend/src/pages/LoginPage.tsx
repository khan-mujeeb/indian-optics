import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "@tanstack/react-router";
import { AlertCircle, ArrowLeft, Eye, Fingerprint, Shield } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";

export function LoginPage() {
  const { login, loginStatus, isLoading, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate({ to: "/dashboard" });
    }
  }, [isAuthenticated, navigate]);

  const isError = loginStatus === "loginError";

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-background">
      {/* Decorative gradient background */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, oklch(0.42 0.14 240 / 0.1) 0%, transparent 70%), radial-gradient(ellipse 60% 50% at 80% 100%, oklch(0.6 0.15 170 / 0.07) 0%, transparent 70%)",
        }}
      />

      {/* Back to home */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="absolute top-6 left-6"
      >
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => navigate({ to: "/" })}
          className="gap-2 text-muted-foreground hover:text-foreground transition-colors duration-200"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Button>
      </motion.div>

      {/* Login card */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        className="relative z-10 w-full max-w-md mx-4"
      >
        <div className="bg-card border border-border shadow-premium rounded-2xl p-8 flex flex-col items-center gap-6">
          {/* Branding */}
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center shadow-elevated">
              <Eye className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground tracking-tight">
                Indian Optics
              </h1>
              <p className="text-sm text-muted-foreground mt-0.5">
                Management Portal
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full border-t border-border" />

          {/* Headline */}
          <div className="text-center">
            <h2 className="font-display text-xl font-semibold text-foreground">
              Admin Login
            </h2>
            <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
              Secure access to your store management dashboard. Only authorized
              admins can sign in.
            </p>
          </div>

          {/* Internet Identity info card */}
          <div className="w-full bg-muted/50 border border-border rounded-xl p-4 flex gap-3">
            <div className="mt-0.5 flex-shrink-0">
              <Fingerprint className="w-5 h-5 text-primary" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-foreground font-display">
                Internet Identity
              </p>
              <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                A secure, password-free authentication system. Your identity is
                protected by cryptographic keys — no passwords, no data leaks.
              </p>
            </div>
          </div>

          {/* Error state */}
          {isError && (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full flex items-start gap-3 bg-destructive/10 border border-destructive/25 rounded-xl p-4"
              role="alert"
              data-ocid="login-error"
            >
              <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-destructive">
                  Login failed
                </p>
                <p className="text-xs text-destructive/80 mt-0.5">
                  Authentication was cancelled or encountered an error. Please
                  try again.
                </p>
              </div>
            </motion.div>
          )}

          {/* Login button */}
          <Button
            type="button"
            onClick={login}
            disabled={isLoading}
            className="w-full h-12 text-base font-display font-semibold gap-3 gradient-primary text-primary-foreground shadow-elevated hover:opacity-90 transition-smooth disabled:opacity-60"
            data-ocid="login-btn"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Authenticating…
              </>
            ) : (
              <>
                <Shield className="w-5 h-5" />
                Login with Internet Identity
              </>
            )}
          </Button>

          {/* Security note */}
          <p className="text-xs text-muted-foreground text-center leading-relaxed">
            By logging in you confirm you are an authorized admin of Indian
            Optics. All actions are securely logged.
          </p>
        </div>

        {/* Footer hint */}
        <p className="text-center text-xs text-muted-foreground mt-5">
          Not an admin?{" "}
          <button
            type="button"
            onClick={() => navigate({ to: "/" })}
            className="text-primary underline underline-offset-2 hover:text-primary/80 transition-colors duration-200"
          >
            Return to the landing page
          </button>
        </p>
      </motion.div>
    </div>
  );
}
