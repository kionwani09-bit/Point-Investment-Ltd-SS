import PageHeader from '../components/PageHeader';
import ProjectsSection from '../components/ProjectsSection';
import { motion } from 'motion/react';
import { Calendar, MapPin, User } from 'lucide-react';

const Projects = () => {
  const featuredProjects = [
    {
      title: "Juba-Nimule Highway Rehabilitation",
      client: "Ministry of Roads & Bridges",
      location: "Juba-Nimule",
      year: "2023",
      image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2075&auto=format&fit=crop",
      description: "A critical infrastructure project involving the rehabilitation of 150km of highway, improving trade routes between South Sudan and Uganda."
    },
    {
      title: "UN House Infrastructure Upgrade",
      client: "United Nations",
      location: "Juba",
      year: "2022",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2070&auto=format&fit=crop",
      description: "Comprehensive civil works including drainage systems, internal road networks, and structural reinforcements for the UN mission headquarters."
    }
  ];

  return (
    <div className="flex flex-col">
      <PageHeader 
        title="Our Portfolio" 
        subtitle="A showcase of engineering excellence and successful project delivery across the Republic of South Sudan."
      />
      
      {/* Featured Projects */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-brand-red font-bold text-sm uppercase tracking-widest mb-4 block">Case Studies</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Featured Projects</h2>
            <p className="text-slate-600">
              Detailed look at some of our most impactful infrastructure and engineering achievements.
            </p>
          </div>

          <div className="space-y-20">
            {featuredProjects.map((project, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
              >
                <div className="lg:w-1/2 relative group overflow-hidden rounded-2xl">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-blue/20 group-hover:bg-transparent transition-colors duration-500"></div>
                </div>
                <div className="lg:w-1/2 space-y-6">
                  <h3 className="text-3xl font-bold text-brand-blue">{project.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{project.description}</p>
                  
                  <div className="grid grid-cols-2 gap-6 pt-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center">
                        <User className="text-brand-red w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Client</p>
                        <p className="text-sm font-bold text-slate-700">{project.client}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center">
                        <MapPin className="text-brand-red w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Location</p>
                        <p className="text-sm font-bold text-slate-700">{project.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center">
                        <Calendar className="text-brand-red w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Year</p>
                        <p className="text-sm font-bold text-slate-700">{project.year}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ProjectsSection />

      <div className="section-padding bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-brand-blue mb-8">Building a Sustainable Future</h2>
          <p className="text-slate-600 mb-12 max-w-2xl mx-auto">
            Explore our track record of successful engineering feats and supply chain excellence that have shaped the infrastructure landscape.
          </p>
          <a href="/contact" className="btn-primary">
            Partner with Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default Projects;
