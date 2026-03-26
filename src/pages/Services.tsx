import PageHeader from '../components/PageHeader';
import ServicesSection from '../components/ServicesSection';
import { CheckCircle2, Truck, Building, HardHat, Ruler, Settings } from 'lucide-react';
import { motion } from 'motion/react';
import work from "../images/work.jpg"

const Services = () => {
  const detailedServices = [
    {
      title: "Civil Engineering & Road Works",
      icon: Truck,
      description: "From major highways to local access roads, we provide end-to-end construction and maintenance services.",
      items: ["Highway Construction", "Bridge Engineering", "Drainage Systems", "Pavement Design", "Road Rehabilitation"]
    },
    {
      title: "Building & Structural Works",
      icon: Building,
      description: "Specializing in commercial, industrial, and residential structures built to international safety codes.",
      items: ["Commercial Complexes", "Industrial Warehouses", "Residential Estates", "Structural Retrofitting", "Foundation Engineering"]
    },
    {
      title: "General Supplies & Logistics",
      icon: Settings,
      description: "A robust supply chain network delivering critical materials and equipment across the region.",
      items: ["Construction Materials", "Heavy Machinery", "Office Equipment", "Specialized Tools", "Logistics Management"]
    }
  ];

  return (
    <div className="flex flex-col">
      <PageHeader 
        title="Our Services" 
        subtitle="Comprehensive civil engineering and general supply solutions tailored to the needs of South Sudan and beyond."
      />
      
      <ServicesSection />

      {/* Detailed Expertise */}
      <section className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Our Technical Expertise</h2>
            <p className="text-slate-600">
              We combine decades of local experience with modern engineering practices to deliver superior results.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {detailedServices.map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100"
              >
                <service.icon className="text-brand-red w-12 h-12 mb-6" />
                <h3 className="text-2xl font-bold text-brand-blue mb-4">{service.title}</h3>
                <p className="text-slate-600 mb-8 text-sm leading-relaxed">{service.description}</p>
                <ul className="space-y-3">
                  {service.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-slate-700 font-medium">
                      <CheckCircle2 className="text-brand-red w-4 h-4" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-brand-blue text-white overflow-hidden relative">
        <div className="absolute inset-0 architectural-grid opacity-10"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-brand-red font-bold text-sm uppercase tracking-widest mb-4 block">The Point Advantage</span>
              <h2 className="text-3xl md:text-4xl font-bold mb-8">Why Partners Trust Point Investments</h2>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Ruler className="text-brand-red w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Technical Precision</h4>
                    <p className="text-slate-400 text-sm">We utilize advanced surveying and design software to ensure every measurement is accurate and every structure is sound.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <HardHat className="text-brand-red w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Local Knowledge</h4>
                    <p className="text-slate-400 text-sm">Our deep understanding of South Sudan's geography and regulatory landscape allows us to navigate challenges that stall others.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Truck className="text-brand-red w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Reliable Logistics</h4>
                    <p className="text-slate-400 text-sm">Our owned fleet of heavy machinery and established supply routes guarantee that materials arrive on time, every time.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden border-8 border-white/5">
                <img 
                  src={work}
                  alt="Construction site" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-brand-red p-8 rounded-xl shadow-2xl">
                <p className="text-4xl font-bold mb-1">100%</p>
                <p className="text-xs font-bold uppercase tracking-widest">Project Completion Rate</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="section-padding bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-brand-blue mb-8">Ready to Start Your Project?</h2>
          <p className="text-slate-600 mb-12 max-w-2xl mx-auto">
            Our team of experts is ready to help you with your civil engineering, building works, or general supply needs.
          </p>
          <a href="/contact" className="btn-primary">
            Get a Free Quote
          </a>
        </div>
      </div>
    </div>
  );
};

export default Services;
