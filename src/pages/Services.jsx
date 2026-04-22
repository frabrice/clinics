import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { services } from '../data/mock';
import SectionHeader from '../components/ui/SectionHeader';

export default function Services() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden min-h-[55vh] flex items-end">
        <img
          src="https://images.unsplash.com/photo-1579154204601-01588f351e67?w=1600&h=700&fit=crop&q=80"
          alt="Demo Clinic Services"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/50 to-forest-900/10" />
        <div className="relative z-10 container-pad pb-16 pt-40">
          <span className="eyebrow text-gold-300 mb-5 block">Our Services</span>
          <h1 className="font-display text-5xl md:text-6xl text-cream-100 font-light leading-tight max-w-2xl">
            Complete care,<br />
            <em className="text-gradient-gold not-italic">all under one roof.</em>
          </h1>
        </div>
      </section>

      {/* SERVICES ALTERNATING */}
      <section className="bg-cream">
        {services.map((svc, i) => (
          <div key={svc.id} className={`grid lg:grid-cols-2 min-h-[420px] border-b border-cream-300 ${i % 2 === 1 ? 'lg:direction-rtl' : ''}`}>
            {/* Image */}
            <div className={`img-zoom overflow-hidden relative ${i % 2 === 1 ? 'lg:order-last' : ''}`}>
              <img
                src={svc.image}
                alt={svc.title}
                className="w-full h-64 lg:h-full object-cover"
              />
              <div className="absolute inset-0 bg-forest-900/10" />
              {/* Number overlay */}
              <div className="absolute bottom-4 left-4 font-display text-6xl text-white/20 font-light leading-none select-none">
                {String(i + 1).padStart(2, '0')}
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col justify-center px-8 py-12 lg:px-14 bg-white">
              <span className="eyebrow text-gold-500 mb-4">{svc.title}</span>
              <h2 className="font-serif text-3xl text-forest-900 mb-4 leading-snug">{svc.title}</h2>
              <p className="text-forest-700/80 text-base leading-relaxed mb-8">{svc.description}</p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="btn-forest gap-2 text-sm">
                  Book This Service <ArrowRight size={14} />
                </Link>
                <Link to="/doctors" className="btn-outline-forest gap-2 text-sm">
                  Meet Our Doctors
                </Link>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* NATURAL MEDICINE HIGHLIGHT */}
      <section className="section-pad bg-forest-900 overflow-hidden relative">
        <img
          src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1400&h=600&fit=crop&q=80"
          alt="African herbal medicine"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative z-10 container-pad text-center">
          <span className="eyebrow text-gold-400 justify-center mb-5 block">Our Approach</span>
          <h2 className="font-display text-4xl md:text-5xl text-cream-100 font-light mb-5 max-w-2xl mx-auto leading-tight">
            Where modern medicine meets<br />
            <em className="text-gradient-gold not-italic">African healing wisdom.</em>
          </h2>
          <p className="text-cream-200/70 max-w-xl mx-auto mb-8 text-base">
            We believe the richest healthcare draws from both worlds — the precision of evidence-based medicine and the holistic depth of Africa's healing traditions. Our preventive care program integrates both.
          </p>
          <Link to="/about" className="btn-gold gap-2">
            Learn More About Us <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* INSURANCE */}
      <section className="py-12 bg-cream border-t border-cream-300">
        <div className="container-pad">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-2xl text-forest-900 mb-2">Insurance & Payment Options</h3>
              <p className="text-forest-600/80 text-sm max-w-xl">We accept RSSB/RAMA, MMI, and most private health insurance providers in Rwanda. Transparent pricing and flexible payment plans for uninsured patients. Contact us to verify your coverage.</p>
            </div>
            <Link to="/contact" className="btn-forest shrink-0 gap-2 text-sm">
              Ask About Pricing <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
