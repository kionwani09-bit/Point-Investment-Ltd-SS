import { motion } from 'motion/react';
import road from "../images/road cont 1.jpg"
import house from "../images/house building.jpg"
import bridge from "../images/bridge.jpg"

const projects = [
  {
    title: "Juba Urban Road Rehabilitation",
    category: "Civil Engineering",
    image: road,
    description: "Major rehabilitation of urban roads in Juba, improving traffic flow and connectivity."
  },
  {
    title: "State Government Complex",
    category: "Building Works",
    image: house,
    description: "Construction of a modern administrative complex for regional government offices."
  },
  {
    title: "Regional Bridge Construction",
    category: "Infrastructure",
    image: bridge,
    description: "Design and construction of a reinforced concrete bridge connecting rural communities."
  },
  {
    title: "NGO Logistics Supply",
    category: "General Supplies",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop",
    description: "Large-scale supply of construction materials and equipment for international NGO projects."
  }
];

const ProjectsSection = () => {
  return (
    <section className="section-padding bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-brand-red font-bold text-sm uppercase tracking-widest mb-4 block">Our Portfolio</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Delivering Impactful Projects Across the Region
            </h2>
            <p className="text-slate-400">
              Explore our track record of successful engineering feats and supply chain excellence that have shaped the infrastructure landscape.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-xl aspect-[16/10]"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-blue via-brand-blue/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <span className="text-brand-red text-xs font-bold uppercase tracking-widest mb-2 block">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-slate-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 max-w-md">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
