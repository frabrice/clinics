import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Star, Phone, Calendar, ArrowUpRight } from 'lucide-react';
import { services, doctors, testimonials, healthTips, clinicInfo } from '../data/mock';
import SectionHeader from '../components/ui/SectionHeader';

/* ─── HERO ──────────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="min-h-screen flex relative bg-cream overflow-hidden">
      {/* Left — content */}
      <div className="w-full lg:w-[52%] flex flex-col justify-center pt-32 pb-20 px-5 sm:px-8 lg:pl-16 xl:pl-24 lg:pr-10 relative z-10">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-7">
          <span className="w-8 h-px bg-gold-400" />
          <span className="eyebrow">Kigali, Rwanda · Est. 2015</span>
        </div>

        {/* Headline */}
        <h1 className="font-display text-[3.2rem] md:text-[4.2rem] lg:text-[4.8rem] leading-[1.05] text-forest-900 mb-6 font-light">
          Where<br />
          <em className="text-gradient-gold not-italic">Healing</em><br />
          Begins.
        </h1>

        <p className="text-base md:text-lg text-forest-600/80 leading-relaxed mb-8 max-w-md">
          Demo Clinic delivers compassionate, expert healthcare to individuals and families across Kigali.
          Modern medicine, grounded in care.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 mb-12">
          <Link to="/contact" className="btn-gold gap-2.5">
            <Calendar size={16} />
            Book an Appointment
          </Link>
          <a
            href={`https://wa.me/${clinicInfo.whatsapp}`}
            target="_blank" rel="noopener noreferrer"
            className="btn-outline-forest gap-2.5"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-green-600"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Chat on WhatsApp
          </a>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-8 pt-8 border-t border-cream-300">
          {[
            { n: '10+',    l: 'Years of Care' },
            { n: '5,000+', l: 'Patients Served' },
            { n: '4',      l: 'Specialists' },
            { n: '98%',    l: 'Satisfaction Rate' },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-display text-3xl text-forest-900 font-light">{s.n}</div>
              <div className="text-xs text-forest-500 uppercase tracking-[0.12em] mt-0.5">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right — image panel */}
      <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-[50%] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1000&h=1200&fit=crop&q=85"
          alt="Demo Clinic — compassionate healthcare in Kigali"
          className="w-full h-full object-cover object-center"
        />
        {/* Forest overlay on left edge */}
        <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/20 to-transparent w-[30%]" />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/30 via-transparent to-forest-900/50" />

        {/* Floating cards */}
        <div className="absolute bottom-10 left-8 right-8 flex flex-col gap-3">
          {/* Appointment card */}
          <div className="bg-white/95 backdrop-blur-sm border border-cream-300 p-4 flex items-center gap-3 shadow-card">
            <div className="w-9 h-9 bg-green-100 flex items-center justify-center flex-shrink-0">
              <CheckCircle2 size={18} className="text-green-600" />
            </div>
            <div>
              <div className="text-xs font-semibold text-forest-900">Appointment Confirmed</div>
              <div className="text-xs text-forest-500 mt-0.5">Today · 10:30am — Dr. Uwimana</div>
            </div>
          </div>

          {/* Rating card */}
          <div className="bg-forest-800/95 backdrop-blur-sm border border-forest-700 p-4 flex items-center gap-3 shadow-dark self-end">
            <div>
              <div className="flex gap-0.5 mb-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={11} className="fill-gold-400 text-gold-400" />)}
              </div>
              <div className="text-xs font-medium text-cream-100">"Truly exceptional care"</div>
              <div className="text-[10px] text-cream-300/60 mt-0.5">— Grace M., Patient</div>
            </div>
          </div>
        </div>

        {/* Heartbeat line */}
        <div className="absolute top-12 right-8 opacity-50">
          <svg width="130" height="44" viewBox="0 0 130 44">
            <polyline
              points="0,22 22,22 30,8 38,36 46,22 56,22 64,4 72,40 80,22 96,22 104,14 112,30 130,22"
              fill="none" stroke="#D4941F" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round"
              className="heartbeat-line"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}

/* ─── MARQUEE STRIP ─────────────────────────────────────────────────────── */
function MarqueeStrip() {
  const items = [
    '10+ Years of Service', '5,000+ Patients Served',
    'General Consultation', 'Dental Care', 'Cardiology',
    'Child & Family Health', 'Preventive Care', 'Laboratory',
    'Kigali, Rwanda', '98% Satisfaction',
  ];
  const doubled = [...items, ...items];
  return (
    <div className="bg-forest-800 py-4 overflow-hidden border-y border-forest-700">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-4 mx-6 text-xs font-medium uppercase tracking-[0.16em] text-cream-200/80">
            {item}
            <span className="w-1 h-1 bg-gold-400 rounded-full" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─── SERVICES ──────────────────────────────────────────────────────────── */
function ServicesSection() {
  return (
    <section className="section-pad bg-cream">
      <div className="container-pad">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <SectionHeader
            eyebrow="Our Services"
            title={<>Complete Care,<br />All Under One Roof</>}
            subtitle="From your first consultation to specialised treatment — we cover every stage of your health journey."
          />
          <Link to="/services" className="btn-outline-forest gap-2 shrink-0 self-start lg:self-auto lg:mb-2">
            All Services <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border border-cream-300">
          {services.map((svc, i) => (
            <Link
              key={svc.id}
              to="/services"
              className="group relative img-zoom border-b border-r border-cream-300 overflow-hidden block"
              style={{ aspectRatio: '4/3' }}
            >
              <img
                src={svc.image}
                alt={svc.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 img-overlay-forest" />

              {/* Number */}
              <div className="absolute top-4 right-4 font-display text-4xl text-white/20 leading-none font-light select-none">
                {String(i + 1).padStart(2, '0')}
              </div>

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <span className="eyebrow text-gold-300 mb-2">{svc.title}</span>
                <p className="text-sm text-cream-100/80 leading-relaxed line-clamp-2">{svc.short}</p>
                <div className="flex items-center gap-2 mt-4 text-xs text-gold-300 font-medium opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-200">
                  Learn more <ArrowUpRight size={12} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── ABOUT STRIP ───────────────────────────────────────────────────────── */
function AboutStrip() {
  return (
    <section className="bg-forest-900 overflow-hidden relative">
      <div className="container-pad grid lg:grid-cols-2 gap-0 min-h-[480px]">
        {/* Image */}
        <div className="relative img-zoom min-h-[300px] lg:min-h-0">
          <img
            src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=900&h=650&fit=crop&q=80"
            alt="Demo Clinic — Our story"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-forest-900/60" />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center py-16 lg:py-20 px-0 lg:pl-16">
          <span className="eyebrow text-gold-400 mb-4">Our Philosophy</span>
          <h2 className="font-display text-4xl lg:text-5xl text-cream-100 font-light leading-tight mb-6">
            Not just treating patients.<br />
            <em className="text-gradient-gold">Building health.</em>
          </h2>
          <p className="text-cream-200/70 text-base leading-relaxed mb-8 max-w-md">
            Since 2015, Demo Clinic has served thousands of patients across Kigali with the belief that healthcare should listen, explain, and follow up. We blend modern medicine with Africa's deep healing traditions.
          </p>
          <div className="grid grid-cols-2 gap-5 mb-8">
            {[['10+', 'Years of Service'], ['5,000+', 'Patients Treated'], ['6', 'Medical Services'], ['98%', 'Satisfaction']].map(([v, l]) => (
              <div key={l} className="border border-forest-700 p-4">
                <div className="font-display text-3xl text-gold-400 font-light mb-1">{v}</div>
                <div className="text-xs text-cream-300/60 uppercase tracking-wide">{l}</div>
              </div>
            ))}
          </div>
          <Link to="/about" className="btn-outline-gold self-start gap-2">
            Our Story <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── DOCTORS ───────────────────────────────────────────────────────────── */
function DoctorsSection() {
  return (
    <section className="section-pad bg-white">
      <div className="container-pad">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <SectionHeader
            eyebrow="Our Team"
            title={<>Doctors Who<br />Listen & Lead</>}
          />
          <Link to="/doctors" className="btn-outline-forest gap-2 shrink-0 self-start lg:self-auto lg:mb-2 text-sm">
            Meet the Team <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {doctors.map((doc, i) => (
            <Link
              key={doc.id}
              to="/doctors"
              className="group block relative"
            >
              {/* Image */}
              <div className="img-zoom relative overflow-hidden mb-4" style={{ aspectRatio: '3/4' }}>
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/70 via-transparent to-transparent" />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-forest-900/0 group-hover:bg-forest-900/20 transition-colors duration-300 flex items-end justify-end p-4">
                  <div className="bg-gold-400 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <ArrowUpRight size={16} className="text-forest-900" />
                  </div>
                </div>
                {/* Available badge */}
                {doc.available && (
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-white/90 px-2 py-1">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse-slow" />
                    <span className="text-[10px] font-semibold text-forest-800 uppercase tracking-wide">Available</span>
                  </div>
                )}
              </div>
              {/* Info */}
              <div>
                <div className="text-[10px] text-gold-500 uppercase tracking-[0.14em] font-medium mb-1">{doc.specialization}</div>
                <h3 className="font-serif text-forest-900 text-base leading-snug group-hover:text-forest-700 transition-colors">{doc.name}</h3>
                <p className="text-xs text-forest-500 mt-0.5">{doc.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── TESTIMONIAL ───────────────────────────────────────────────────────── */
function TestimonialSection() {
  return (
    <section className="section-pad bg-cream-100 border-y border-cream-300 overflow-hidden relative">
      {/* Large quote mark */}
      <div className="absolute top-0 left-8 font-display text-[14rem] text-forest-100 leading-none select-none pointer-events-none">
        "
      </div>

      <div className="container-pad relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Quote */}
          <div>
            <span className="eyebrow text-gold-500 mb-6 block">Patient Voices</span>
            <blockquote className="font-display text-3xl lg:text-4xl text-forest-900 font-light leading-snug italic mb-8">
              "I have been coming to Demo Clinic for five years. The doctors listen — really listen. I finally understood my own health."
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-forest-800 flex items-center justify-center text-cream-100 font-bold text-sm">
                GM
              </div>
              <div>
                <div className="font-medium text-forest-900 text-sm">Grace Mukamana</div>
                <div className="text-xs text-forest-500">Patient since 2019 · Remera, Kigali</div>
              </div>
            </div>
          </div>

          {/* Other testimonials */}
          <div className="space-y-5">
            {testimonials.slice(1).map((t) => (
              <div key={t.id} className="bg-white border border-cream-300 p-5">
                <div className="flex gap-0.5 mb-3">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={12} className="fill-gold-400 text-gold-400" />)}
                </div>
                <p className="text-sm text-forest-700 leading-relaxed italic mb-3">"{t.text}"</p>
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 bg-forest-100 flex items-center justify-center text-forest-700 text-xs font-bold">
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-forest-900">{t.name}</div>
                    <div className="text-[10px] text-forest-400">{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── HEALTH TIPS ───────────────────────────────────────────────────────── */
function HealthTipsSection() {
  const [main, ...rest] = healthTips.slice(0, 3);
  return (
    <section className="section-pad bg-white">
      <div className="container-pad">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-14">
          <SectionHeader
            eyebrow="Health Education"
            title={<>Insights from<br />Our Doctors</>}
          />
          <Link to="/health-tips" className="btn-outline-forest gap-2 shrink-0 self-start lg:self-auto lg:mb-2 text-sm">
            All Articles <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid lg:grid-cols-5 gap-0 border border-cream-300">
          {/* Featured article */}
          <Link
            to={`/health-tips/${main.id}`}
            className="lg:col-span-3 group img-zoom relative block"
            style={{ minHeight: '420px' }}
          >
            <img
              src={main.image}
              alt={main.title}
              className="w-full h-full object-cover absolute inset-0"
            />
            <div className="absolute inset-0 img-overlay-forest" />
            <div className="absolute inset-0 flex flex-col justify-end p-8">
              <span className="pill bg-gold-400 text-forest-900 mb-4 self-start">{main.category}</span>
              <h3 className="font-serif text-cream-100 text-2xl leading-snug mb-3 group-hover:text-gold-200 transition-colors">
                {main.title}
              </h3>
              <p className="text-sm text-cream-200/80 line-clamp-2 mb-4">{main.summary}</p>
              <div className="text-xs text-gold-300 font-medium flex items-center gap-1.5">
                {main.author} · {main.readTime}
              </div>
            </div>
          </Link>

          {/* Side articles */}
          <div className="lg:col-span-2 flex flex-col divide-y divide-cream-300 border-l border-cream-300">
            {rest.map((tip) => (
              <Link
                key={tip.id}
                to={`/health-tips/${tip.id}`}
                className="group flex gap-4 p-6 hover:bg-cream-50 transition-colors"
              >
                <div className="img-zoom w-24 h-24 flex-shrink-0 overflow-hidden">
                  <img
                    src={tip.image}
                    alt={tip.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="pill text-[10px] text-gold-500 uppercase tracking-wider bg-gold-50 mb-2 self-start inline-flex">
                    {tip.category}
                  </span>
                  <h4 className="font-serif text-sm text-forest-900 leading-snug line-clamp-2 group-hover:text-forest-700 transition-colors mb-1">
                    {tip.title}
                  </h4>
                  <p className="text-xs text-forest-500">{tip.readTime}</p>
                </div>
              </Link>
            ))}

            {/* CTA block */}
            <div className="flex-1 bg-forest-800 p-6 flex flex-col justify-center">
              <div className="font-display text-2xl text-cream-100 font-light mb-2">
                Stay informed.
              </div>
              <p className="text-sm text-cream-300/70 mb-4">
                Subscribe to health tips from our doctors.
              </p>
              <Link to="/contact" className="btn-gold text-sm py-2.5 self-start gap-2">
                Subscribe <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── WHY CHOOSE US ─────────────────────────────────────────────────────── */
function WhySection() {
  const reasons = [
    { n: '01', icon: '🏥', title: 'Modern Facilities', desc: 'State-of-the-art equipment in a clean, welcoming environment designed around patient comfort.' },
    { n: '02', icon: '👨‍⚕️', title: 'Expert Specialists', desc: 'Internationally trained doctors with deep local understanding of Rwandan health needs.' },
    { n: '03', icon: '⏱️', title: 'Minimal Wait Times', desc: 'Book online or by phone. We respect your time — appointments start when they should.' },
    { n: '04', icon: '💬', title: 'Ongoing Patient Care', desc: 'We stay connected — SMS reminders, follow-up calls, and regular health tips from our doctors.' },
    { n: '05', icon: '🌿', title: 'Holistic Approach', desc: 'We blend modern medicine with Africa\'s healing wisdom — treating the whole person, not just symptoms.' },
    { n: '06', icon: '🔬', title: 'Rapid Lab Results', desc: 'On-site laboratory delivers same-visit diagnostics so treatment can begin without delay.' },
  ];
  return (
    <section className="section-pad bg-cream">
      <div className="container-pad">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <SectionHeader
              eyebrow="Why Demo Clinic"
              title={<>Healthcare Built<br />Around You</>}
              subtitle="Every part of our clinic was designed around what patients in Kigali truly need — not just treatment, but ongoing care, clear communication, and real connection."
            />
            <Link to="/about" className="btn-forest gap-2 mt-2">
              Learn About Us <ArrowRight size={15} />
            </Link>

            {/* Image */}
            <div className="mt-10 img-zoom overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=700&h=420&fit=crop&q=80"
                alt="African herbal medicine — traditional healing at Demo Clinic"
                className="w-full h-60 object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 border border-cream-300">
            {reasons.map((r, i) => (
              <div
                key={r.n}
                className={`p-6 border-b border-r border-cream-300 hover:bg-white transition-colors ${
                  i % 2 === 1 ? 'border-r-0' : ''
                } ${i >= reasons.length - 2 ? 'border-b-0' : ''}`}
              >
                <div className="font-display text-4xl text-forest-100 font-light mb-3 select-none">{r.n}</div>
                <div className="text-lg mb-2">{r.icon}</div>
                <h3 className="font-serif text-base text-forest-900 mb-1.5">{r.title}</h3>
                <p className="text-xs text-forest-600/80 leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── CTA BANNER ────────────────────────────────────────────────────────── */
function CTABanner() {
  return (
    <section className="relative overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=1600&h=600&fit=crop&q=80"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-forest-900/85" />
      <div className="relative z-10 container-pad py-20 lg:py-28 text-center">
        <span className="eyebrow text-gold-400 mb-5 justify-center">Take the first step</span>
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-cream-100 font-light mb-5 leading-tight">
          Ready to prioritise<br />your <em className="text-gradient-gold not-italic">health?</em>
        </h2>
        <p className="text-cream-200/70 text-lg mb-10 max-w-lg mx-auto">
          Our reception team is available Monday through Saturday. Book today and experience care that truly cares.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link to="/contact" className="btn-gold gap-2.5">
            <Calendar size={16} />
            Book an Appointment
          </Link>
          <a href={`tel:${clinicInfo.phone}`} className="btn-ghost gap-2.5">
            <Phone size={16} />
            {clinicInfo.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─── PAGE ──────────────────────────────────────────────────────────────── */
export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <ServicesSection />
      <AboutStrip />
      <DoctorsSection />
      <TestimonialSection />
      <HealthTipsSection />
      <WhySection />
      <CTABanner />
    </>
  );
}
