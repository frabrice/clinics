import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, ArrowUpRight } from 'lucide-react';
import { clinicInfo } from '../../data/mock';

export default function Footer() {
  return (
    <footer className="bg-forest-900 text-cream-200">
      {/* Main footer */}
      <div className="container-pad py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-3 mb-6 group">
              <div className="w-9 h-9 bg-forest-700 flex items-center justify-center group-hover:bg-forest-600 transition-colors">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                  <path d="M12 4v16M4 12h16" stroke="#D4941F" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <div className="font-serif text-cream-100 text-base leading-tight">Demo Clinic</div>
                <div className="text-[10px] text-cream-300/60 uppercase tracking-[0.14em]">Kigali · Rwanda</div>
              </div>
            </Link>
            <p className="text-sm text-cream-300/70 leading-relaxed mb-6">
              Premium healthcare in the heart of Kigali. Compassionate, professional care for every patient — every visit.
            </p>
            {/* Social / contact icons */}
            <div className="flex gap-3">
              <a
                href={`https://wa.me/${clinicInfo.whatsapp}`}
                target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 bg-green-700/40 hover:bg-green-600/60 flex items-center justify-center transition-colors border border-green-700/30"
                aria-label="WhatsApp"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-green-300"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </a>
              <a
                href={`mailto:${clinicInfo.email}`}
                className="w-9 h-9 bg-forest-700/60 hover:bg-forest-600/60 flex items-center justify-center transition-colors border border-forest-600/30"
                aria-label="Email"
              >
                <Mail size={15} className="text-gold-300" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-cream-100 font-medium text-xs uppercase tracking-[0.16em] mb-5">Navigation</h4>
            <ul className="space-y-3">
              {[
                { l: 'About the Clinic',    to: '/about' },
                { l: 'Our Services',        to: '/services' },
                { l: 'Meet Our Doctors',    to: '/doctors' },
                { l: 'Health Tips',         to: '/health-tips' },
                { l: 'Book Appointment',    to: '/contact' },
              ].map(({ l, to }) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-cream-300/70 hover:text-gold-300 transition-colors flex items-center gap-1.5 group">
                    <span className="w-0 group-hover:w-3 h-px bg-gold-400 transition-all duration-200" />
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-cream-100 font-medium text-xs uppercase tracking-[0.16em] mb-5">Services</h4>
            <ul className="space-y-3">
              {['General Consultation', 'Dental Care', 'Preventive Care', 'Child & Family Health', 'Cardiology', 'Laboratory'].map((s) => (
                <li key={s}>
                  <Link to="/services" className="text-sm text-cream-300/70 hover:text-gold-300 transition-colors flex items-center gap-1.5 group">
                    <span className="w-0 group-hover:w-3 h-px bg-gold-400 transition-all duration-200" />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-cream-100 font-medium text-xs uppercase tracking-[0.16em] mb-5">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={14} className="text-gold-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-cream-300/70">{clinicInfo.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={14} className="text-gold-400 flex-shrink-0" />
                <a href={`tel:${clinicInfo.phone}`} className="text-sm text-cream-300/70 hover:text-gold-300 transition-colors">
                  {clinicInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={14} className="text-gold-400 flex-shrink-0" />
                <a href={`mailto:${clinicInfo.email}`} className="text-sm text-cream-300/70 hover:text-gold-300 transition-colors break-all">
                  {clinicInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={14} className="text-gold-400 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-cream-300/70">
                  <div>Mon – Sat: 7:30am – 6:00pm</div>
                  <div>Sunday: 9:00am – 1:00pm</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Gold divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold-600/30 to-transparent" />

      {/* Bottom bar */}
      <div className="container-pad py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-xs text-cream-300/40">
          © {new Date().getFullYear()} Demo Clinic, Kigali. All rights reserved.
        </p>
        <p className="text-xs text-cream-300/40">
          Demo built by{' '}
          <a href="https://thicktek.com" className="text-gold-400/80 hover:text-gold-300 transition-colors font-medium">
            Thick Tek Solutions
          </a>
        </p>
      </div>
    </footer>
  );
}
