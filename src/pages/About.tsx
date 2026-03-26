import PageHeader from '../components/PageHeader';
import AboutSection from '../components/AboutSection';
import { Shield, Users, History, Award } from 'lucide-react';
import { motion } from 'motion/react';

const About = () => {
  const stats = [
    { label: 'Years of Experience', value: '18+' },
    { label: 'Projects Completed', value: '150+' },
    { label: 'Expert Engineers', value: '45+' },
    { label: 'Regional Offices', value: '3' },
  ];

  return (
    <div className="flex flex-col">
      <PageHeader 
        title="About Point Investments" 
        subtitle="A legacy of engineering excellence and reliable procurement solutions in South Sudan since 2006."
      />
      
      <AboutSection />

      {/* Stats Section */}
      <div className="bg-brand-blue py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <p className="text-brand-red text-4xl md:text-5xl font-bold mb-2">{stat.value}</p>
                <p className="text-slate-300 text-sm uppercase tracking-widest font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Our History */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-brand-red font-bold text-sm uppercase tracking-widest mb-4 block">Our Journey</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Building the Nation's Backbone Since 2006</h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Founded in the wake of the Comprehensive Peace Agreement, Point Investments was born from a vision to rebuild and modernize the infrastructure of South Sudan. Our founders, a group of visionary South Sudanese engineers, recognized the critical need for local expertise in civil engineering and logistics.
                </p>
                <p>
                  Over the past nearly two decades, we have evolved from a small contracting firm into a multi-disciplinary engineering powerhouse. We have successfully navigated the complexities of the regional landscape, delivering critical infrastructure projects even in the most challenging environments.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-8 rounded-xl border border-slate-100 flex flex-col items-center text-center">
                <History className="text-brand-red w-10 h-10 mb-4" />
                <h4 className="font-bold text-brand-blue mb-2">Established</h4>
                <p className="text-xs text-slate-500">Founded in Juba with a focus on local infrastructure.</p>
              </div>
              <div className="bg-slate-50 p-8 rounded-xl border border-slate-100 flex flex-col items-center text-center">
                <Award className="text-brand-red w-10 h-10 mb-4" />
                <h4 className="font-bold text-brand-blue mb-2">Growth</h4>
                <p className="text-xs text-slate-500">Expanded services to include general supplies and consultancy.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality & Safety */}
      <section className="section-padding bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Uncompromising Quality & Safety</h2>
            <p className="text-slate-400">
              At Point Investments, safety isn't just a policy—it's our culture. We adhere to international engineering standards to ensure every project is built to last.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl">
              <Shield className="text-brand-red w-12 h-12 mb-6" />
              <h3 className="text-xl font-bold mb-4">Safety First</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                We maintain a zero-harm policy on all our sites. Our comprehensive safety management systems protect our workers, partners, and the communities we serve.
              </p>
            </div>
            <div className="p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl">
              <Award className="text-brand-red w-12 h-12 mb-6" />
              <h3 className="text-xl font-bold mb-4">Quality Assurance</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                From material selection to final inspection, our QA/QC protocols ensure that every square inch of our work meets or exceeds technical specifications.
              </p>
            </div>
            <div className="p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl">
              <Users className="text-brand-red w-12 h-12 mb-6" />
              <h3 className="text-xl font-bold mb-4">Local Empowerment</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                We are committed to developing local talent. Over 90% of our workforce is recruited locally, and we invest heavily in technical training and skills transfer.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
