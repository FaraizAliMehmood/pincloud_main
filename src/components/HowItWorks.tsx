import { motion } from "framer-motion";
import { ClipboardList, Settings, Rocket } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    step: "01",
    title: "Sign Up & Setup",
    description: "Create your account in seconds and configure your workspace to match your business needs.",
  },
  {
    icon: Settings,
    step: "02",
    title: "Import & Customize",
    description: "Import your existing data and customize dashboards, workflows, and automations.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Grow Your Business",
    description: "Start managing CRM, inventory, and expenses seamlessly from a single platform.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 hero-gradient relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full bg-accent/10 blur-3xl" />
      </div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-sm font-medium text-primary-foreground/90 mb-4">
            How It Works
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Get Started in Minutes
          </h2>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto text-lg">
            Three simple steps to transform the way you run your business
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-2">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass rounded-2xl p-8 text-center"
            >
              <div className="inline-flex h-14 w-14 rounded-xl bg-primary-foreground/10 items-center justify-center mb-5">
                <s.icon size={28} className="text-accent" />
              </div>
              <span className="text-sm font-bold text-accent mb-2 block">STEP {s.step}</span>
              <h3 className="font-display text-xl font-semibold text-primary-foreground mb-3">{s.title}</h3>
              <p className="text-primary-foreground/70 leading-relaxed">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
