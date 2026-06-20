import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, TrendingUp, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroDashboard from "@/assets/hero-dashboard.png";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";

const defaultStats = [
  { icon: Users, value: "10K+", label: "Active Users" },
  { icon: TrendingUp, value: "$5M+", label: "Revenue Tracked" },
  { icon: Sparkles, value: "99%", label: "Uptime" },
];

interface HeroBanner {
  id?: string;
  badge?: string;
  title?: string;
  description?: string;
  imageUrl?: string;
  image?: string;
  link?: string;
  productUrl?: string;
  ctaText?: string;
  secondaryCtaText?: string;
  stats?: Array<{ value: string; label: string }>;
}

const HeroSection = () => {
  const [banners, setBanners] = useState<HeroBanner[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        setLoading(true);
        const bannersRef = collection(db, "banners");
        const q = query(bannersRef, where("isActive", "==", true));
        const snapshot = await getDocs(q);
        const docs = snapshot.docs
          .map((doc) => ({ id: doc.id, ...doc.data() })) as (HeroBanner & { type?: string })[];
        const regularBanners = docs.filter((d) => d.type === "regular");
        if (regularBanners.length > 0) {
          setBanners(regularBanners);
        }
      } catch (err) {
        console.error("Error fetching banners:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBanners();
  }, []);

  useEffect(() => {
    if (banners.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [banners.length]);

  const banner = banners[currentSlide] ?? null;
  const badge = banner?.badge ?? "All-in-One Business Suite";
  const title = banner?.title ?? "Manage Your Business Smarter";
  const description =
    banner?.description ??
    "Streamline your CRM, inventory, and expenses in one powerful platform. No hidden fees, no complexity.";
  const heroImage =
    banner?.imageUrl ?? banner?.image ?? heroDashboard;
  const stats = banner?.stats?.length
    ? banner.stats.map((s) => ({
        icon: s.label.toLowerCase().includes("user") ? Users : s.label.toLowerCase().includes("revenue") ? TrendingUp : Sparkles,
        value: s.value,
        label: s.label,
      }))
    : defaultStats;

  return (
    <section className="hero-gradient relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full bg-primary/30 blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-sm font-medium text-primary-foreground/90 mb-6">
                  <Sparkles size={14} />
                  {badge}
                </span>

                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
                  {title}
                </h1>

                <p className="text-lg text-primary-foreground/70 mb-8 max-w-lg">
                  {description}
                </p>

                <div className="flex flex-wrap gap-4 mb-4">
                  <Button
                    size="lg"
                    className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold text-base px-8 h-12 rounded-xl"
                    onClick={() => { const url = banner?.productUrl || banner?.link; if (url) window.open(url); }}
                  >
                    {banner?.ctaText ?? "Start Free Trial"}
                  </Button>
                  <Button
                    size="lg"
                    className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold text-base px-8 h-12 rounded-xl"
                    onClick={() => { const url = banner?.productUrl || banner?.link; if (url) window.open(url); }}
                  >
                    Watch Demo
                  </Button>
                </div>

                {/* App Store & Google Play buttons */}
                <div className="flex flex-wrap gap-4 mb-12">
                  <a
                    href="https://apps.apple.com/app/pointbox"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-black text-white px-5 py-3 rounded-2xl hover:bg-black/90 transition-colors"
                  >
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                    </svg>
                    <div className="text-left">
                      <span className="block text-[10px] leading-tight">Download on the</span>
                      <span className="block text-sm font-semibold leading-tight">App Store</span>
                    </div>
                  </a>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.pointbox"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-black text-white px-5 py-3 rounded-2xl hover:bg-black/90 transition-colors"
                  >
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                      <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                    </svg>
                    <div className="text-left">
                      <span className="block text-[10px] leading-tight uppercase">Get it on</span>
                      <span className="block text-sm font-semibold leading-tight">Google Play</span>
                    </div>
                  </a>
                </div>

                {/* Stats */}
                <div className="flex gap-8 md:gap-12">
                  {stats.map((stat) => (
                    <div key={stat.label} className="text-center md:text-left">
                      <div className="flex items-center gap-2 mb-1">
                        <stat.icon size={18} className="text-accent" />
                        <span className="font-display text-2xl md:text-3xl font-bold text-primary-foreground">{stat.value}</span>
                      </div>
                      <span className="text-sm text-primary-foreground/60">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {banners.length > 1 && (
              <div className="flex items-center gap-4 mt-6">
                <button
                  onClick={() => setCurrentSlide((p) => (p - 1 + banners.length) % banners.length)}
                  className="w-10 h-10 rounded-full flex items-center justify-center border border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <div className="flex gap-2">
                  {banners.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentSlide(i)}
                      className={`h-2 rounded-full transition-all ${
                        i === currentSlide ? "w-8 bg-primary-foreground" : "w-2 bg-primary-foreground/40 hover:bg-primary-foreground/60"
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={() => setCurrentSlide((p) => (p + 1) % banners.length)}
                  className="w-10 h-10 rounded-full flex items-center justify-center border border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </motion.div>

          {/* Right image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="relative animate-float"
              >
                <img
                  src={heroImage}
                  alt={banner?.title ?? "BizFlow Dashboard showing CRM, Inventory and Expense tracking"}
                  className="rounded-2xl glow-shadow w-full"
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
