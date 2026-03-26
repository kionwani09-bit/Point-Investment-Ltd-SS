import { motion } from 'motion/react';
import { Route, Building2, HardHat, Truck, ShieldCheck, Settings } from 'lucide-react';

const services = [
  {
    title: "Civil Engineering",
    description: "Comprehensive road construction, bridge building, and infrastructure development tailored to regional needs.",
    icon: Route,
    features: ["Road Construction", "Bridge Engineering", "Drainage Systems"]
  },
  {
    title: "Building Works",
    description: "High-quality commercial and residential building construction with a focus on durability and modern design.",
    icon: Building2,
    features: ["Commercial Complexes", "Residential Housing", "Industrial Facilities"]
  },
  {
    title: "General Supplies",
    description: "Reliable procurement and supply chain solutions for construction materials and essential equipment.",
    icon: Truck,
    features: ["Construction Materials", "Heavy Machinery", "Office Supplies"]
  },
  {
    title: "Project Management",
    description: "Professional oversight of engineering projects from conception to completion, ensuring timelines and budgets.",
    icon: HardHat,
    features: ["Site Supervision", "Cost Estimation", "Quality Control"]
  },
  {
    title: "Infrastructure Maintenance",
    description: "Ongoing maintenance and rehabilitation services for existing roads, buildings, and public utilities.",
    icon: Settings,
    features: ["Road Rehabilitation", "Building Renovation", "Utility Repairs"]
  },
  {
    title: "Consultancy Services",
    description: "Technical advisory and feasibility studies for large-scale engineering and infrastructure projects.",
    icon: ShieldCheck,
    features: ["Feasibility Studies", "Technical Audits", "Design Consulting"]
  }
];

const ServicesSection = () => {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-red font-bold text-sm uppercase tracking-widest mb-4 block">Our Services</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Comprehensive Solutions for Complex Infrastructure
          </h2>
          <p className="text-slate-600">
            We offer a wide range of specialized services designed to meet the growing infrastructure needs of South Sudan and the surrounding region.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 bg-slate-50 rounded-xl border border-slate-100 hover:border-brand-red/30 hover:shadow-xl transition-all group"
            >
              <div className="w-14 h-14 bg-brand-blue rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-red transition-colors">
                <service.icon className="text-white w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="text-xs font-semibold text-slate-500 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-brand-red rounded-full"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
