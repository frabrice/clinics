import { Link } from 'react-router-dom';
import { Globe, ArrowRight } from 'lucide-react';
import { doctors } from '../data/mock';

export default function Doctors() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden min-h-[55vh] flex items-end">
        <img
          src="https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=1600&h=700&fit=crop&q=80"
          alt="Demo Clinic — Our Doctors"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/50 to-forest-900/10" />
        <div className="relative z-10 container-pad pb-16 pt-40">
          <span className="eyebrow text-gold-300 mb-5 block">Our Team</span>
          <h1 className="font-display text-5xl md:text-6xl text-cream-100 font-light leading-tight max-w-2xl">
            Doctors who listen<br />
            <em className="text-gradient-gold not-italic">and lead.</em>
          </h1>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-14 bg-cream border-b border-cream-300">
        <div className="container-pad max-w-3xl">
          <p className="font-display text-2xl text-forest-800 font-light leading-relaxed italic">
            "Every doctor at Demo Clinic was chosen as much for their character as their credentials. We believe medicine is first a human relationship."
          </p>
          <p className="text-sm text-gold-500 font-medium mt-4">— Dr. Amina Uwimana, Medical Director</p>
        </div>
      </section>

      {/* DOCTORS */}
      <section className="section-pad bg-white">
        <div className="container-pad space-y-0">
          {doctors.map((doc, i) => (
            <div
              key={doc.id}
              className={`grid lg:grid-cols-5 border border-cream-300 mb-6 overflow-hidden group`}
            >
              {/* Image */}
              <div className={`lg:col-span-2 img-zoom relative ${i % 2 === 1 ? 'lg:order-last' : ''}`}>
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-full h-72 lg:h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/60 via-transparent to-transparent" />
                {/* Available */}
                {doc.available && (
                  <div className="absolute top-4 left-4 flex items-center gap-2 bg-white/90 px-3 py-1.5">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse-slow" />
                    <span className="text-[10px] font-semibold text-forest-800 uppercase tracking-wide">Accepting Patients</span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="lg:col-span-3 p-8 lg:p-10 flex flex-col justify-center">
                <span className="eyebrow text-gold-500 mb-4">{doc.specialization}</span>
                <h2 className="font-display text-4xl text-forest-900 font-light mb-1">{doc.name}</h2>
                <p className="text-sm text-forest-500 font-medium mb-6 uppercase tracking-wide">{doc.title}</p>
                <p className="text-forest-700/80 text-sm leading-relaxed mb-6">{doc.bio}</p>

                <div className="flex items-center gap-2 mb-8">
                  <Globe size={13} className="text-gold-500 flex-shrink-0" />
                  <span className="text-xs text-forest-500">
                    <span className="font-medium uppercase tracking-wide">Languages: </span>
                    {doc.languages.join(', ')}
                  </span>
                </div>

                <Link to="/contact" className="btn-forest self-start gap-2 text-sm">
                  Book with {doc.name.split(' ').slice(-1)[0]} <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* JOIN */}
      <section className="py-16 bg-forest-900 border-t border-forest-700">
        <div className="container-pad text-center">
          <h2 className="font-display text-3xl text-cream-100 font-light mb-3">Are you a healthcare professional?</h2>
          <p className="text-cream-300/60 text-sm mb-7 max-w-md mx-auto">
            Demo Clinic is always seeking compassionate, qualified doctors and healthcare staff to join our team.
          </p>
          <a href="mailto:careers@democlinic.rw" className="btn-gold gap-2 text-sm">
            Send Your CV <ArrowRight size={14} />
          </a>
        </div>
      </section>
    </>
  );
}
