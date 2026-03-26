import { Link } from 'react-router-dom';
import logo from "../images/logo.png"

const Footer = () => {
  return (
    <footer className="bg-brand-blue text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="h-16 bg-white p-2 rounded-sm">
                <img 
                  src={logo} 
                  alt="Point Investments Logo" 
                  className="h-full w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Leading the way in civil engineering and general supplies since 2006. Committed to building a sustainable future for South Sudan.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><Link to="/" className="hover:text-brand-red transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-brand-red transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-brand-red transition-colors">Our Services</Link></li>
              <li><Link to="/projects" className="hover:text-brand-red transition-colors">Portfolio</Link></li>
              <li><Link to="/contact" className="hover:text-brand-red transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Services</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><Link to="/services" className="hover:text-brand-red transition-colors">Road Construction</Link></li>
              <li><Link to="/services" className="hover:text-brand-red transition-colors">Building Works</Link></li>
              <li><Link to="/services" className="hover:text-brand-red transition-colors">General Supplies</Link></li>
              <li><Link to="/services" className="hover:text-brand-red transition-colors">Infrastructure Maintenance</Link></li>
              <li><Link to="/services" className="hover:text-brand-red transition-colors">Technical Consultancy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-slate-400 text-sm mb-6">Subscribe to our newsletter for the latest updates and project news.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-slate-800 border-none rounded-md px-4 py-2 text-sm w-full focus:ring-1 focus:ring-brand-red outline-none"
              />
              <button className="bg-brand-red text-white px-4 py-2 rounded-md font-bold text-sm hover:bg-white hover:text-brand-blue transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-xs">
          <p>© {new Date().getFullYear()} Point Investments Ltd. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
