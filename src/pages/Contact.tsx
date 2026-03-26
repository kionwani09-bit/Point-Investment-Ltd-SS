import PageHeader from '../components/PageHeader';
import ContactSection from '../components/ContactSection';
import { motion } from 'motion/react';
import { HelpCircle, Clock, MessageSquare, MapPin } from 'lucide-react';

const Contact = () => {
  const faqs = [
    {
      q: "How can I request a project quotation?",
      a: "You can fill out the contact form on this page, or email us directly at projects@pointinvestments.com. Please include project specifications and location for a more accurate estimate."
    },
    {
      q: "What regions do you operate in?",
      a: "While our headquarters are in Juba, we operate across all ten states of South Sudan and have the capacity to handle regional projects in East Africa."
    },
    {
      q: "Are you registered with the Ministry of Roads and Bridges?",
      a: "Yes, Point Investments is a fully registered and licensed engineering firm with all relevant South Sudanese government bodies and international regulatory agencies."
    }
  ];

  return (
    <div className="flex flex-col">
      <PageHeader 
        title="Contact Us" 
        subtitle="Connect with our technical team to discuss your next infrastructure project or supply chain requirements."
      />
      
      <ContactSection />

      {/* Additional Info */}
      <section className="section-padding bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6">
                <Clock className="text-brand-red w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-brand-blue mb-4">Business Hours</h4>
              <p className="text-slate-600 text-sm">Monday - Friday: 8:00 AM - 5:00 PM</p>
              <p className="text-slate-600 text-sm">Saturday: 9:00 AM - 1:00 PM</p>
              <p className="text-slate-600 text-sm">Sunday: Closed</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6">
                <MessageSquare className="text-brand-red w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-brand-blue mb-4">Support</h4>
              <p className="text-slate-600 text-sm">For technical support or existing project inquiries, please contact your assigned project manager or call our main office.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6">
                <HelpCircle className="text-brand-red w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-brand-blue mb-4">General Inquiries</h4>
              <p className="text-slate-600 text-sm">For all other matters, including partnerships and careers, please email info@pointinvestmentss.com</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-brand-blue mb-4">Frequently Asked Questions</h2>
            <p className="text-slate-600">Quick answers to common questions about our services and operations.</p>
          </div>
          
          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 bg-slate-50 rounded-xl border border-slate-100"
              >
                <h4 className="text-lg font-bold text-brand-blue mb-3">{faq.q}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      {/* <section className="h-[400px] w-full bg-slate-200 relative overflow-hidden">
        <div className="absolute inset-0 architectural-grid opacity-30"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl shadow-2xl border border-slate-100 text-center max-w-xs">
            <MapPin className="text-brand-red w-10 h-10 mx-auto mb-4" />
            <h4 className="font-bold text-brand-blue mb-2">Our Headquarters</h4>
            <p className="text-xs text-slate-500">Plot 45, Airport Road, Juba, South Sudan</p>
            <div className="mt-4 h-1 w-12 bg-brand-red mx-auto"></div>
          </div>
        </div>
      </section> */}
    </div>
  );
};

export default Contact;
