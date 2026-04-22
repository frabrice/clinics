import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ChevronRight } from 'lucide-react';
import { clinicInfo } from '../../data/mock';

const navLinks = [
  { label: 'Home',        to: '/' },
  { label: 'About',       to: '/about' },
  { label: 'Services',    to: '/services' },
  { label: 'Our Doctors', to: '/doctors' },
  { label: 'Health Tips', to: '/health-tips' },
  { label: 'Contact',     to: '/contact' },
];

export default function Navbar() {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location              = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { setOpen(false); window.scrollTo(0,0); }, [location]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-white border-b border-cream-300 shadow-card'
        : 'bg-white/90 backdrop-blur-md'
    }`}>
      {/* Slim top bar */}
      <div className="bg-forest-800 text-cream-100 text-[11px] font-medium tracking-wide hidden md:block">
        <div className="container-pad flex items-center justify-between py-2">
          <span className="opacity-70">{clinicInfo.hours}</span>
          <div className="flex items-center gap-5">
            <a href={`tel:${clinicInfo.phone}`} className="flex items-center gap-1.5 hover:text-gold-300 transition-colors">
              <Phone size={11} /> {clinicInfo.phone}
            </a>
            <a
              href={`https://wa.me/${clinicInfo.whatsapp}`}
              target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-green-300 hover:text-green-200 transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-3 h-3 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="container-pad">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 bg-forest-800 flex items-center justify-center group-hover:bg-forest-900 transition-colors">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                <path d="M12 4v16M4 12h16" stroke="#D4941F" strokeWidth="2.5" strokeLinecap="round"/>
              </svg>
            </div>
            <div>
              <div className="font-serif text-forest-900 text-base leading-tight tracking-tight">
                Demo Clinic
              </div>
              <div className="text-[10px] text-forest-500 uppercase tracking-[0.14em] leading-tight">
                Kigali · Rwanda
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-150 border-b-2 ${
                    isActive
                      ? 'text-forest-800 border-gold-400'
                      : 'text-forest-600 border-transparent hover:text-forest-900 hover:border-forest-200'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/contact" className="btn-forest text-sm py-2.5 px-6">
              Book Appointment
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 text-forest-700 hover:bg-cream-100 transition-colors"
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-cream-300 shadow-card-lg">
          <div className="container-pad py-5 flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `flex items-center justify-between px-4 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-forest-800 bg-cream-100 border-l-2 border-gold-400'
                      : 'text-forest-700 hover:bg-cream-50'
                  }`
                }
              >
                {link.label}
                <ChevronRight size={14} className="text-forest-300" />
              </NavLink>
            ))}
            <Link to="/contact" className="btn-forest text-sm mt-3 justify-center">
              Book Appointment
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
