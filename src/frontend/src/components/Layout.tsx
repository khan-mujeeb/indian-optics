import { Glasses, Mail, MapPin, Phone } from "lucide-react";
import { Navbar } from "./Navbar";

interface LayoutProps {
  children: React.ReactNode;
  hideNavbar?: boolean;
  hideFooter?: boolean;
}

export function Layout({
  children,
  hideNavbar = false,
  hideFooter = false,
}: LayoutProps) {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {!hideNavbar && <Navbar />}

      <main className="flex-1">{children}</main>

      {!hideFooter && (
        <footer className="bg-card border-t border-border mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Brand column */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                    <Glasses className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <span className="font-display font-bold text-foreground">
                    Indian Optics
                  </span>
                </div>
                <p className="text-muted-foreground text-sm font-body leading-relaxed max-w-xs">
                  Providing premium optical care with precision lenses, expert
                  eye testing, and a wide range of frames.
                </p>
              </div>

              {/* Contact column */}
              <div className="space-y-3">
                <h4 className="font-display font-semibold text-foreground text-sm uppercase tracking-wider">
                  Contact
                </h4>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-muted-foreground text-sm font-body">
                    <Phone className="w-3.5 h-3.5 text-primary shrink-0" />
                    +91 98765 43210
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground text-sm font-body">
                    <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
                    info@indianoptics.in
                  </li>
                  <li className="flex items-start gap-2 text-muted-foreground text-sm font-body">
                    <MapPin className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                    123 Main Street, City Center, India
                  </li>
                </ul>
              </div>

              {/* Hours column */}
              <div className="space-y-3">
                <h4 className="font-display font-semibold text-foreground text-sm uppercase tracking-wider">
                  Working Hours
                </h4>
                <ul className="space-y-1.5 text-muted-foreground text-sm font-body">
                  <li className="flex justify-between gap-4">
                    <span>Mon – Sat</span>
                    <span className="text-foreground font-medium">
                      9:00 AM – 8:00 PM
                    </span>
                  </li>
                  <li className="flex justify-between gap-4">
                    <span>Sunday</span>
                    <span className="text-foreground font-medium">
                      10:00 AM – 5:00 PM
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground font-body">
              <span>© {year} Indian Optics. All rights reserved.</span>
              <span>
                Built with love using{" "}
                <a
                  href={caffeineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  caffeine.ai
                </a>
              </span>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
