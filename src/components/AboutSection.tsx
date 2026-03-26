import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import machinery from "../images/machinery1.jpg"

const AboutSection = () => {
  return (
    <section className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-square rounded-lg overflow-hidden shadow-2xl">
              <img
                src={ machinery }
                alt="Engineers working"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-brand-blue p-8 rounded-lg shadow-xl hidden md:block">
              <p className="text-brand-red text-5xl font-bold mb-1">2006</p>
              <p className="text-white text-sm font-medium uppercase tracking-widest">Year Founded</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="text-brand-red font-bold text-sm uppercase tracking-widest mb-4 block">About Our Company</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              A Legacy of Engineering Excellence in South Sudan
            </h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Point Investments was established by a team of dedicated and experienced engineers who have been actively involved in the contracting industry since 2006. We have grown into a trusted partner for infrastructure development across the Republic of South Sudan and beyond.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {[
                "Civil Engineering Experts",
                "General Supplies Logistics",
                "Regional Impact Focus",
                "Technical Excellence",
                "Reliable Project Delivery",
                "Sustainable Solutions"
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="text-brand-red w-5 h-5" />
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="space-y-6">
              <div className="p-6 bg-white rounded-lg border-l-4 border-brand-red shadow-sm">
                <h4 className="font-bold text-brand-blue mb-2">Our Mission</h4>
                <p className="text-slate-600 text-sm">To provide high-quality engineering services and general supplies that contribute to the sustainable development of infrastructure in the region.</p>
              </div>
              <div className="p-6 bg-white rounded-lg border-l-4 border-brand-blue shadow-sm">
                <h4 className="font-bold text-brand-blue mb-2">Our Vision</h4>
                <p className="text-slate-600 text-sm">To be the leading engineering and contracting firm in East Africa, recognized for professionalism, integrity, and technical innovation.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
