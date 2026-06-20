import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Facebook, Instagram, Youtube, Linkedin } from "lucide-react";
import logo from "@/assets/logo.png";

const XIcon = ({ gradient = false }: { gradient?: boolean }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill={gradient ? "url(#nav-icon-gradient)" : "currentColor"}
    className="size-5"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const TikTokIcon = ({ gradient = false }: { gradient?: boolean }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill={gradient ? "url(#nav-icon-gradient)" : "currentColor"}
    className="size-5"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

const navLinks = [
  { label: "Services", href: "/services" },
  // { label: "How It Works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "Newsletters", href: "/newsletters" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const SCROLL_THRESHOLD = 80;

interface NavbarProps {
  variant?: "glass" | "solid";
}

const Navbar = ({ variant = "glass" }: NavbarProps) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (variant !== "glass") return;
    const handleScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [variant]);

  const isSolid = variant === "solid" || (variant === "glass" && scrolled);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isSolid ? "bg-background/95 backdrop-blur-sm border-b border-border" : "glass"
      }`}
    >
      {/* SVG gradient definition for solid state icons */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="nav-icon-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(221 83% 53%)" />
            <stop offset="100%" stopColor="hsl(199 89% 48%)" />
          </linearGradient>
        </defs>
      </svg>
      <div className="container mx-auto grid grid-cols-3 items-center py-4 px-6">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Logo" className="h-12 w-auto" />
        </Link>

        {/* Desktop - centered nav links */}
        <div className="hidden md:flex items-center justify-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className={`text-sm font-medium transition-colors ${
                isSolid
                  ? "text-gradient hover:text-foreground"
                  : "text-primary-foreground/80 hover:text-primary-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Social icons + Mobile menu button - right aligned */}
        <div className="flex items-center justify-end gap-4">
          <div className="hidden md:flex items-center gap-3">
            {[
              { label: "X (Twitter)", icon: <XIcon gradient={isSolid} /> },
              { label: "Facebook", icon: <Facebook className="size-5" {...(isSolid && { stroke: "url(#nav-icon-gradient)" })} /> },
              { label: "Instagram", icon: <Instagram className="size-5" {...(isSolid && { stroke: "url(#nav-icon-gradient)" })} /> },
              { label: "TikTok", icon: <TikTokIcon gradient={isSolid} /> },
              { label: "YouTube", icon: <Youtube className="size-5" {...(isSolid && { stroke: "url(#nav-icon-gradient)" })} /> },
              { label: "LinkedIn", icon: <Linkedin className="size-5" {...(isSolid && { stroke: "url(#nav-icon-gradient)" })} /> },
            ].map(({ label, icon }) => (
              <a
                key={label}
                href="#"
                className={`transition-all duration-300 ${
                  isSolid ? "opacity-90 hover:opacity-100" : "text-primary-foreground/80 hover:text-primary-foreground"
                }`}
                aria-label={label}
              >
                {icon}
              </a>
            ))}
          </div>
          <button
            className={`md:hidden ${isSolid ? "text-foreground" : "text-primary-foreground"}`}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div
          className={`md:hidden border-t px-6 pb-6 pt-2 space-y-3 ${
            isSolid ? "bg-background border-border" : "glass border-primary-foreground/10"
          }`}
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className={`block text-sm font-medium py-2 ${
                isSolid ? "text-foreground/80" : "text-primary-foreground/80"
              }`}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
