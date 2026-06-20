import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

interface Plan {
  id?: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular: boolean;
}

const DEFAULT_PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    price: "$0",
    period: "/month",
    description: "Perfect for trying things out",
    features: ["14 day free trial", "1 user seat", "Core CRM features", "Email support"],
    popular: false,
  },
  {
    id: "professional",
    name: "Professional",
    price: "$29",
    period: "/month",
    description: "For growing teams",
    features: ["14 day free trial", "5 user seats", "Full CRM + inventory", "Priority support"],
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "$99",
    period: "/month",
    description: "Unlimited scale",
    features: ["Unlimited seats", "All features", "Custom integrations", "Dedicated support"],
    popular: false,
  },
];

const PricingSection = () => {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const plansRef = collection(db, "package_plans");
        const snapshot = await getDocs(plansRef);
        const docs = snapshot.docs.map((doc) => {
          const d = doc.data();
          const priceNum = typeof d.price === "number" ? d.price : Number(d.price) || 0;
          const currency = d.currency ?? "USD";
          const priceStr = currency === "USD" ? `$${priceNum}` : `${currency} ${priceNum}`;
          const features: string[] = Array.isArray(d.features) ? [...d.features] : [];
          if (d.numberOfUsers != null) features.unshift(`${d.numberOfUsers} user seats`);
          if (d.trialDays != null && d.trialDays > 0) features.unshift(`${d.trialDays} day free trial`);
          if (d.modules && typeof d.modules === "object") {
            const moduleNames = Object.entries(d.modules)
              .filter(([, enabled]) => enabled === true)
              .map(([key]) => key.charAt(0).toUpperCase() + key.slice(1));
            features.push(...moduleNames);
          }
          return {
            id: doc.id,
            name: d.packageName ?? d.name ?? "",
            price: priceStr,
            period: d.timePeriod ? `/${d.timePeriod}` : "/month",
            description: d.description ?? "",
            features: features.length > 0 ? features : ["Full access to all features"],
            popular: Boolean(d.popular),
          };
        }) as Plan[];

        setPlans(docs.length > 0 ? docs : DEFAULT_PLANS);
      } catch (err) {
        console.error("Error fetching package_plans:", err);
        setPlans(DEFAULT_PLANS);
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            Pricing
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Plans That Scale With You
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Start free, upgrade when you're ready. No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {loading ? (
            <div className="col-span-full text-center py-12 text-muted-foreground">
              Loading plans...
            </div>
          ) : plans.length === 0 ? (
            <div className="col-span-full text-center py-12 text-muted-foreground">
              No plans available at the moment.
            </div>
          ) : (
          plans.map((plan, i) => (
            <motion.div
              key={plan.id ?? plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`rounded-2xl p-8 border card-hover ${
                plan.popular
                  ? "bg-primary text-primary-foreground border-primary relative"
                  : "bg-card text-foreground border-border"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground text-xs font-bold px-4 py-1 rounded-full">
                  Most Popular
                </span>
              )}
              <h3 className={`font-display text-xl font-semibold ${plan.description ? "mb-2" : "mb-6"}`}>{plan.name}</h3>
              {plan.description && (
                <p className={`text-sm mb-6 ${plan.popular ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                  {plan.description}
                </p>
              )}
              <div className="mb-6">
                <span className="font-display text-4xl font-bold">{plan.price}</span>
                <span className={`text-sm ${plan.popular ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                  {plan.period}
                </span>
              </div>
              <Button
                className={`w-full mb-8 h-11 rounded-xl font-semibold ${
                  plan.popular
                    ? "bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                }`}
              >
                Get Started
              </Button>
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <Check size={16} className={plan.popular ? "text-accent" : "text-primary"} />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))
          )}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
