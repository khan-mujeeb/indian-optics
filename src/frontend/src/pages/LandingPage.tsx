import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitContact } from "@/hooks/useRecords";
import type { ContactInput } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  Award,
  BarChart3,
  ChevronRight,
  Clock,
  Eye,
  Mail,
  MapPin,
  Package,
  Phone,
  Search,
  ShieldCheck,
  Star,
  ThumbsUp,
  Users,
} from "lucide-react";
import { useRef, useState } from "react";

// ─── Data ────────────────────────────────────────────────────────────────────

const stats = [
  {
    icon: Users,
    label: "Customers Served",
    value: "5,000+",
    color: "text-primary",
  },
  {
    icon: Award,
    label: "Years Experience",
    value: "15+",
    color: "text-accent",
  },
  {
    icon: Package,
    label: "Frames Available",
    value: "500+",
    color: "text-primary",
  },
  {
    icon: ThumbsUp,
    label: "Satisfaction Rate",
    value: "98%",
    color: "text-accent",
  },
];

const features = [
  {
    icon: Eye,
    title: "Record Management",
    description:
      "Keep detailed records of every customer's prescription, frame choice, and purchase history — all in one secure place.",
  },
  {
    icon: Search,
    title: "Fast Customer Search",
    description:
      "Instantly find any customer by name or phone number. No more flipping through paper files.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Cloud Data",
    description:
      "Your data is encrypted and safely stored on the Internet Computer — always available, never lost.",
  },
  {
    icon: BarChart3,
    title: "Quick Reports",
    description:
      "Get daily sales summaries and customer insights at a glance — run your business smarter.",
  },
];

const reviews = [
  {
    name: "Priya Mehta",
    rating: 5,
    text: "Excellent service! Dr. Rajesh Kumar thoroughly checked my vision and recommended the perfect lenses. Very professional.",
  },
  {
    name: "Amit Sharma",
    rating: 5,
    text: "Best optical shop in Mumbai. Wide frame selection and the staff is incredibly knowledgeable. Highly recommend!",
  },
  {
    name: "Sunita Patil",
    rating: 5,
    text: "I've been coming here for 10 years. The quality of lenses and personal attention is unmatched. Truly trusted experts.",
  },
  {
    name: "Rajan Iyer",
    rating: 5,
    text: "Quick turnaround, great pricing, and the most comfortable progressive lenses I've ever worn. Five stars!",
  },
  {
    name: "Kavya Nair",
    rating: 5,
    text: "The digital eye test was thorough and the anti-glare coating they recommended has changed how I work. Fantastic shop!",
  },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: static decorative list
        <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
      ))}
    </div>
  );
}

function SectionHeading({
  label,
  title,
  subtitle,
}: {
  label: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="text-center mb-12 space-y-3">
      <Badge
        variant="secondary"
        className="font-display tracking-wide text-xs uppercase px-3 py-1"
      >
        {label}
      </Badge>
      <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

// ─── Sections ────────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image + gradient overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/hero-optical.dim_1200x600.jpg"
          alt="Indian Optics premium eyewear"
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, oklch(0.2 0.14 240 / 0.92), oklch(0.25 0.12 240 / 0.75), oklch(0.3 0.15 170 / 0.55))",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-2xl animate-in fade-in slide-in-from-bottom-8 duration-700">
          <Badge className="mb-6 bg-white/10 text-white border-white/20 font-display text-sm">
            ✦ Trusted Optical Care Since 2009
          </Badge>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-[1.1] mb-6">
            Clear Vision,
            <br />
            <span
              className="text-transparent bg-clip-text"
              style={{
                backgroundImage:
                  "linear-gradient(to right, oklch(0.85 0.12 170), oklch(0.9 0.08 195))",
              }}
            >
              Better Life
            </span>
          </h1>
          <p className="text-xl text-white/80 leading-relaxed mb-10 max-w-xl">
            Professional eye care, premium frames, and expert optical solutions
            — all delivered with decades of experience and genuine care for your
            vision.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/login">
              <Button
                type="button"
                size="lg"
                className="gradient-primary text-white font-display font-semibold px-8 py-6 text-base shadow-premium hover:shadow-lg transition-smooth hover:scale-105 border-0"
                data-ocid="hero-cta-manage"
              >
                Manage Store
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <a href="#about">
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="bg-white/10 text-white border-white/30 hover:bg-white/20 font-display font-semibold px-8 py-6 text-base transition-smooth"
                data-ocid="hero-cta-learn"
              >
                Learn More
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <title>wave divider</title>
          <path
            d="M0 60V30C240 0 480 0 720 30C960 60 1200 60 1440 30V60H0Z"
            fill="oklch(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
}

function StatsSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(({ icon: Icon, label, value, color }) => (
            <Card
              key={label}
              className="bg-card border-border shadow-subtle hover:shadow-elevated transition-smooth hover:-translate-y-1 text-center p-6"
            >
              <CardContent className="p-0 flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Icon className={`w-6 h-6 ${color}`} />
                </div>
                <span className={`text-4xl font-display font-bold ${color}`}>
                  {value}
                </span>
                <span className="text-sm text-muted-foreground font-body leading-tight">
                  {label}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section className="py-24 bg-muted/30" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="What We Offer"
          title="Everything Your Optical Business Needs"
          subtitle="Streamline operations, delight customers, and grow your practice with purpose-built tools."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, title, description }) => (
            <Card
              key={title}
              className="bg-card border-border shadow-subtle hover:shadow-premium transition-smooth hover:-translate-y-2 group"
            >
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shadow-elevated group-hover:scale-110 transition-smooth">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-display font-semibold text-foreground">
                  {title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="py-24 bg-background" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Visual */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-premium aspect-[4/3] gradient-primary flex items-center justify-center">
              <div className="text-center text-white p-12 space-y-4">
                <Eye className="w-20 h-20 mx-auto opacity-80" />
                <p className="text-2xl font-display font-bold">Indian Optics</p>
                <p className="text-white/70 font-body">Trusted Since 2009</p>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 bg-card border border-border rounded-xl shadow-premium p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                <Award className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-sm font-display font-semibold text-foreground">
                  ISO Certified
                </p>
                <p className="text-xs text-muted-foreground">Quality Assured</p>
              </div>
            </div>
          </div>
          {/* Text */}
          <div className="space-y-6">
            <Badge
              variant="secondary"
              className="font-display text-xs uppercase tracking-wide px-3 py-1"
            >
              About Us
            </Badge>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground leading-tight">
              Mumbai's Most Trusted Optical Care
            </h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              Indian Optics has been a cornerstone of vision health in Mumbai
              since 2009. We combine advanced diagnostic technology with a
              carefully curated selection of premium eyewear from leading global
              brands.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our commitment goes beyond selling glasses. We build lasting
              relationships with every patient — understanding their lifestyle,
              profession, and visual needs to recommend solutions that genuinely
              improve their quality of life. From children's first frames to
              specialty lenses for demanding professionals, we are here for
              every step of your vision journey.
            </p>
            <ul className="space-y-2">
              {[
                "Premium Frame Collections",
                "Digital Eye Testing",
                "Same-Day Lens Fitting",
                "Warranty on all Products",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-foreground"
                >
                  <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <ChevronRight className="w-3 h-3 text-accent" />
                  </div>
                  <span className="text-sm font-body">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function OwnerSection() {
  return (
    <section className="py-24 bg-muted/30" id="owner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Meet the Expert"
          title="Led by a Dedicated Professional"
        />
        <div className="max-w-3xl mx-auto">
          <Card className="bg-card border-border shadow-premium overflow-hidden">
            <CardContent className="p-0">
              <div className="flex flex-col md:flex-row gap-0">
                {/* Image placeholder */}
                <div className="md:w-64 flex-shrink-0 gradient-primary flex items-center justify-center py-12 md:py-0">
                  <div className="w-28 h-28 rounded-full bg-white/20 border-4 border-white/40 flex items-center justify-center shadow-premium">
                    <span className="text-3xl font-display font-bold text-white">
                      RK
                    </span>
                  </div>
                </div>
                {/* Info */}
                <div className="flex-1 p-8 space-y-4">
                  <div>
                    <h3 className="text-2xl font-display font-bold text-foreground">
                      Dr. Rajesh Kumar
                    </h3>
                    <p className="text-accent font-body font-medium mt-1">
                      Chief Optometrist &amp; Founder
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "B.Optometry",
                      "15+ Years Exp.",
                      "Licensed Optometrist",
                      "Vision Therapy Certified",
                    ].map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="text-xs font-body"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    Dr. Rajesh Kumar holds a Bachelor's degree in Optometry and
                    has dedicated over 15 years to improving the vision health
                    of thousands of patients across Mumbai. His meticulous
                    approach to eye examinations, combined with an in-depth
                    knowledge of optics and lens technology, ensures every
                    patient receives the most accurate prescription and the best
                    possible eyewear solution.
                  </p>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    "Good vision is not a luxury — it is the foundation of a
                    fulfilling life. At Indian Optics, we treat every patient as
                    family."
                  </p>
                  <p className="text-xs text-muted-foreground italic font-body">
                    — Dr. Rajesh Kumar
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function ReviewsSection() {
  return (
    <section className="py-24 bg-background" id="reviews">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Customer Reviews"
          title="What Our Patients Say"
          subtitle="Real stories from the people who trust Indian Optics with their vision."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map(({ name, rating, text }) => (
            <Card
              key={name}
              className="bg-card border-border shadow-subtle hover:shadow-elevated transition-smooth hover:-translate-y-1"
            >
              <CardContent className="p-6 space-y-4">
                <StarRating count={rating} />
                <p className="text-foreground/80 text-sm leading-relaxed italic">
                  "{text}"
                </p>
                <div className="flex items-center gap-3 pt-2 border-t border-border">
                  <div className="w-9 h-9 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-display font-bold text-white">
                      {name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-display font-semibold text-foreground">
                      {name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Verified Customer
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function ShopDetailsSection() {
  const shopInfo = [
    {
      icon: MapPin,
      label: "Address",
      lines: [
        "123 Vision Street, Dadar West",
        "Mumbai - 400001, Maharashtra, India",
      ],
    },
    {
      icon: Phone,
      label: "Phone",
      lines: ["+91 98765 43210", "+91 22 2430 1234"],
    },
    {
      icon: Clock,
      label: "Working Hours",
      lines: ["Mon–Sat: 9:00 AM – 8:00 PM", "Sunday: 10:00 AM – 6:00 PM"],
    },
    {
      icon: Mail,
      label: "Email",
      lines: ["info@indianoptics.in", "appointments@indianoptics.in"],
    },
  ];

  return (
    <section className="py-24 bg-muted/30" id="shop">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Find Us"
          title="Visit Indian Optics"
          subtitle="We're conveniently located in the heart of Mumbai. Come in for a free eye check-up."
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Map placeholder */}
          <div className="rounded-2xl overflow-hidden shadow-premium aspect-video relative">
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.7 0.08 230), oklch(0.6 0.1 200))",
              }}
            >
              {/* Grid overlay for map feel */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "linear-gradient(oklch(0.4 0.1 240) 1px, transparent 1px), linear-gradient(90deg, oklch(0.4 0.1 240) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />
              <div className="relative z-10 text-center space-y-3">
                <MapPin className="w-12 h-12 text-primary mx-auto" />
                <p className="text-foreground/70 font-display font-semibold text-lg">
                  123 Vision Street
                </p>
                <p className="text-muted-foreground text-sm">
                  Mumbai - 400001, Maharashtra
                </p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2"
                >
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="font-display text-xs"
                  >
                    Open in Google Maps
                    <ChevronRight className="ml-1 w-3 h-3" />
                  </Button>
                </a>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-5">
            {shopInfo.map(({ icon: Icon, label, lines }) => (
              <div
                key={label}
                className="flex gap-4 p-4 bg-card rounded-xl border border-border shadow-subtle hover:shadow-elevated transition-smooth"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-body uppercase tracking-wide mb-0.5">
                    {label}
                  </p>
                  {lines.map((line) => (
                    <p key={line} className="text-sm font-body text-foreground">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [form, setForm] = useState<ContactInput>({
    name: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const submitContact = useSubmitContact();

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.phone || !form.message) return;
    setStatus("loading");
    try {
      await submitContact.mutateAsync(form);
      setStatus("success");
      setForm({ name: "", phone: "", message: "" });
      formRef.current?.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="py-24 bg-background" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Get in Touch"
          title="We'd Love to Hear From You"
          subtitle="Have a question or want to book an appointment? Send us a message and we'll get back to you shortly."
        />
        <div className="max-w-xl mx-auto">
          <Card className="bg-card border-border shadow-elevated">
            <CardContent className="p-8">
              {status === "success" ? (
                <div
                  className="text-center py-8 space-y-4"
                  data-ocid="contact-success"
                >
                  <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto">
                    <ThumbsUp className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-display font-semibold text-foreground">
                    Message Sent!
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Thank you for reaching out. We'll contact you within 24
                    hours.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStatus("idle")}
                    className="mt-2"
                    data-ocid="contact-send-another"
                  >
                    Send another message
                  </Button>
                </div>
              ) : (
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  data-ocid="contact-form"
                >
                  <div className="space-y-1.5">
                    <label
                      htmlFor="name"
                      className="text-sm font-display font-medium text-foreground"
                    >
                      Full Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Enter your name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      data-ocid="contact-input-name"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="phone"
                      className="text-sm font-display font-medium text-foreground"
                    >
                      Phone Number
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      data-ocid="contact-input-phone"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="message"
                      className="text-sm font-display font-medium text-foreground"
                    >
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="How can we help you?"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      required
                      data-ocid="contact-input-message"
                    />
                  </div>
                  {status === "error" && (
                    <p className="text-destructive text-sm">
                      Something went wrong. Please try again.
                    </p>
                  )}
                  <Button
                    type="submit"
                    className="w-full gradient-primary text-white font-display font-semibold border-0 shadow-elevated hover:shadow-premium transition-smooth"
                    disabled={status === "loading"}
                    data-ocid="contact-submit"
                  >
                    {status === "loading" ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function LandingNavbar() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b border-border shadow-subtle"
      data-ocid="landing-nav"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Eye className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-lg text-foreground">
              Indian Optics
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            {[
              { href: "#features", label: "Features" },
              { href: "#about", label: "About" },
              { href: "#reviews", label: "Reviews" },
              { href: "#contact", label: "Contact" },
            ].map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="text-sm font-body text-muted-foreground hover:text-foreground transition-smooth"
              >
                {label}
              </a>
            ))}
          </div>
          <Link to="/login">
            <Button
              type="button"
              size="sm"
              className="gradient-primary text-white font-display font-semibold border-0 shadow-subtle hover:shadow-elevated transition-smooth"
              data-ocid="nav-cta-login"
            >
              Admin Login
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}

function LandingFooter() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="bg-card border-t border-border py-12"
      data-ocid="landing-footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Eye className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="font-display font-bold text-foreground">
                Indian Optics
              </p>
              <p className="text-xs text-muted-foreground">
                Clear Vision, Better Life
              </p>
            </div>
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#hero" className="hover:text-foreground transition-smooth">
              Home
            </a>
            <a
              href="#about"
              className="hover:text-foreground transition-smooth"
            >
              About
            </a>
            <a
              href="#contact"
              className="hover:text-foreground transition-smooth"
            >
              Contact
            </a>
            <Link
              to="/login"
              className="hover:text-foreground transition-smooth"
            >
              Admin
            </Link>
          </div>
          <p className="text-xs text-muted-foreground text-center">
            © {year} Indian Optics. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground transition-smooth"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── Main Export ─────────────────────────────────────────────────────────────

export function LandingPage() {
  return (
    <div className="min-h-screen">
      <LandingNavbar />
      <main className="pt-16">
        <HeroSection />
        <StatsSection />
        <FeaturesSection />
        <AboutSection />
        <OwnerSection />
        <ReviewsSection />
        <ShopDetailsSection />
        <ContactSection />
      </main>
      <LandingFooter />
    </div>
  );
}
