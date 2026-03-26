import { motion } from 'motion/react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

const PageHeader = ({ title, subtitle }: PageHeaderProps) => {
  return (
    <div className="relative pt-32 pb-20 bg-brand-blue overflow-hidden">
      <div className="absolute inset-0 architectural-grid opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-blue/50"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 uppercase tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              {subtitle}
            </p>
          )}
          <div className="mt-8 flex justify-center">
            <div className="h-1 w-20 bg-brand-red"></div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PageHeader;
