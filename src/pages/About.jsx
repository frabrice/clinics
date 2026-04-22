import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';

const milestones = [
  { year: '2015', event: 'Demo Clinic opened in Kiyovu with 2 doctors and a laboratory.' },
  { year: '2017', event: 'Dental care department launched. Over 500 patients served in the first year.' },
  { year: '2019', event: 'Expanded to include a cardiology unit and preventive care programs.' },
  { year: '2021', event: 'Dedicated pediatrics wing opened under Dr. Clarisse Ingabire.' },
  { year: '2023', event: 'Launched the patient portal and SMS appointment system.' },
  { year: '2025', event: 'Serving over 5,000 patients annually. One of Kigali\'s leading private clinics.' },
];

const values = [
  { icon: '❤️', title: 'Compassion First', desc: 'Every patient is treated with dignity, empathy, and genuine concern — not just as a case, but as a person.' },
  { icon: '🔬', title: 'Clinical Excellence', desc: 'Our physicians uphold the highest standards of evidence-based medicine, continuously updating their practice.' },
  { icon: '🌿', title: 'African Healing Roots', desc: 'We respect and integrate Africa\'s rich tradition of natural wellness alongside modern clinical care.' },
  { icon: '🔒', title: 'Patient Privacy', desc: 'Your medical information is handled with strict confidentiality at every stage of care.' },
];

export default function About() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden min-h-[60vh] flex items-end">
        <img
          src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1600&h=800&fit=crop&q=80"
          alt="Demo Clinic"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/50 to-forest-900/20" />
        <div className="relative z-10 container-pad pb-16 pt-40">
          <span className="eyebrow text-gold-300 mb-5 block">About Us</span>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-cream-100 font-light leading-[1.05] max-w-3xl">
            A clinic built on trust,<br />
            <em className="text-gradient-gold not-italic">not just treatment.</em>
          </h1>
        </div>
      </section>

      {/* STORY */}
      <section className="section-pad bg-cream">
        <div className="container-pad">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeader eyebrow="Our Story" title="From a Vision to a Community Institution" />
              <div className="space-y-4 text-forest-700/80 text-base leading-relaxed">
                <p>Demo Clinic was founded in 2015 with a single belief: that every person in Kigali deserves healthcare that listens, explains, and follows up.</p>
                <p>We started with a general consultation room and a small laboratory. Today, we offer six specialised services, a team of four expert doctors, and a community of over 5,000 patients who trust us with their most important asset — their health.</p>
                <p>What has never changed is our approach: unhurried appointments, clear explanations, and genuine follow-through. We blend modern medicine with Africa's deep healing traditions. We don't just treat illness. We build health.</p>
              </div>
              <div className="mt-8 space-y-3">
                {['Internationally trained medical staff', 'Modern diagnostic equipment on-site', 'SMS reminders and follow-up care', 'Multilingual: English, French, Kinyarwanda'].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-gold-500 flex-shrink-0" />
                    <span className="text-forest-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="img-zoom overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&h=600&fit=crop&q=80"
                  alt="African healing herbs — Demo Clinic holistic approach"
                  className="w-full h-[420px] object-cover"
                />
              </div>
              {/* Stat block */}
              <div className="absolute -bottom-6 -left-4 bg-forest-800 p-6 border border-forest-700">
                <div className="font-display text-5xl text-gold-400 font-light mb-1">10+</div>
                <div className="text-xs text-cream-300/70 uppercase tracking-wide">Years Serving Kigali</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section-pad bg-white border-y border-cream-300">
        <div className="container-pad">
          <SectionHeader eyebrow="Our Values" title="What Guides Everything We Do" subtitle="These four principles shape every decision — from how we hire doctors to how we greet patients at reception." center />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 border border-cream-300 mt-12">
            {values.map((v, i) => (
              <div key={v.title} className={`p-8 border-b border-r border-cream-300 hover:bg-cream-50 transition-colors ${i % 2 === 1 ? 'border-r-0' : ''} ${i >= 2 ? 'border-b-0' : ''}`}>
                <div className="text-3xl mb-4">{v.icon}</div>
                <h3 className="font-serif text-xl text-forest-900 mb-3">{v.title}</h3>
                <p className="text-sm text-forest-600/80 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="section-pad bg-forest-900">
        <div className="container-pad">
          <SectionHeader eyebrow="Our Journey" title="A Decade of Growth" subtitle="From a small consultation room to a full-service medical center." center light />
          <div className="max-w-3xl mx-auto mt-12 space-y-0">
            {milestones.map((m, i) => (
              <div key={m.year} className="flex gap-6 group">
                {/* Timeline line */}
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-forest-800 border border-gold-600/40 flex items-center justify-center flex-shrink-0 z-10">
                    <span className="text-gold-400 text-[11px] font-semibold tracking-wide">{m.year}</span>
                  </div>
                  {i < milestones.length - 1 && (
                    <div className="w-px flex-1 bg-forest-700 my-0" style={{ minHeight: '32px' }} />
                  )}
                </div>
                <div className="pb-8 pt-3">
                  <p className="text-cream-200/70 text-sm leading-relaxed">{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-cream border-t border-cream-300">
        <div className="container-pad text-center">
          <h2 className="font-display text-4xl text-forest-900 font-light mb-4">
            Come see the difference yourself.
          </h2>
          <p className="text-forest-600/80 mb-8 max-w-md mx-auto text-sm">
            Book a consultation and experience patient-centred healthcare at its best.
          </p>
          <Link to="/contact" className="btn-forest gap-2">
            Book an Appointment <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
