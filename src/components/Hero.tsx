import { motion } from 'motion/react';
import { ArrowRight, Building2, ShieldCheck, Globe } from 'lucide-react';
import logist from "../images/logist.jpg"

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden flex flex-col justify-center pt-20">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "linear" }}
          className="w-full h-full"
        >
         
           
        </motion.div>
        <div className="absolute inset-0 bg-brand-blue/80 mix-blend-multiply"></div>
        <div className="absolute inset-0 architectural-grid opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-blue via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col lg:flex-row items-center gap-16">
        <div className="flex-1">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="h-px w-12 bg-brand-red"></span>
              <span className="text-brand-red text-xs font-bold tracking-[0.3em] uppercase">
                Engineering Excellence Since 2006
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-8">
              Precision Engineering. <br />
              <span className="text-brand-red italic font-serif font-normal">Reliable</span> Solutions.
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 mb-12 leading-relaxed max-w-xl border-l-2 border-brand-red/30 pl-6">
              Point Investments delivers world-class civil engineering and procurement services across South Sudan, transforming complex challenges into sustainable infrastructure.
            </p>
            
            <div className="flex flex-wrap gap-6">
              <a href="/services" className="btn-primary flex items-center justify-center gap-3 group px-10">
                Explore Services
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="/contact" className="btn-primary bg-white text-brand-blue hover:bg-brand-red hover:text-white flex items-center justify-center px-10">
                Request a Consultation
              </a>
            </div>
          </motion.div>
        </div>

        {/* Featured Image on the Right */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex-1 relative hidden lg:block"
        >
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-8 border-white/5">
            <img
              src={logist}
              alt="Engineering Project"
              className="w-full h-full object-cover aspect-[4/5]"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative Elements */}
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-red/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-red/20 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 -translate-y-1/2 -left-10 z-20 bg-white p-6 rounded-xl shadow-xl hidden xl:block">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-red rounded-lg flex items-center justify-center">
                <Building2 className="text-white w-6 h-6" />
              </div>
              <div>
                <p className="text-brand-blue font-bold text-lg">150+</p>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Projects</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
