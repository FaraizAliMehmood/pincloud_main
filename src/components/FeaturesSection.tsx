import { motion } from "framer-motion";
import { Users, UserPlus, MapPin, ShieldCheck, FolderLock, UserCheck, BarChart3, Package, ShoppingCart, Wallet } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Manage Clients",
    description: "Keep all your client information in one place. Track interactions, store contact details, and build stronger relationships.",
  },
  {
    icon: UserPlus,
    title: "Manage Leads",
    description: "Capture, qualify, and nurture leads through your sales pipeline. Never miss an opportunity with organized lead tracking.",
  },
  {
    icon: MapPin,
    title: "Manage Geofence",
    description: "Define geographic boundaries and get notified when team members enter or exit designated areas.",
  },
  {
    icon: ShieldCheck,
    title: "Manage Warranty Claims",
    description: "Streamline warranty claim submissions, track status, and resolve customer issues faster with a centralized claims system.",
  },
  {
    icon: FolderLock,
    title: "Manage Document Vaults",
    description: "Securely store, organize, and access important documents. Control permissions and keep sensitive files protected.",
  },
  {
    icon: UserCheck,
    title: "Manage Employees Attendances",
    description: "Track clock-in and clock-out times, manage leave requests, and maintain accurate attendance records for your team.",
  },
  {
    icon: BarChart3,
    title: "Manage Reports",
    description: "Generate insights with customizable reports and dashboards. Track performance metrics and make data-driven decisions.",
  },
  {
    icon: Package,
    title: "Manage Inventory",
    description: "Real-time stock monitoring, automated reorder alerts, and seamless inventory control across your warehouses.",
  },
  {
    icon: ShoppingCart,
    title: "Manage Orders",
    description: "Process orders from quote to delivery. Track order status, manage fulfillment, and keep customers informed.",
  },
  {
    icon: Wallet,
    title: "Manage Collections",
    description: "Track payments, follow up on outstanding balances, and streamline your accounts receivable process.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const FeaturesSection = () => {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Everything You Need to Grow
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Powerful tools designed to streamline every aspect of your business operations
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={item}
              className="group bg-card rounded-2xl p-8 border border-border card-hover"
            >
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <feature.icon size={24} className="text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
