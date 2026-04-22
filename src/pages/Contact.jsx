import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import { clinicInfo } from '../data/mock';

const serviceOptions = [
  'General Consultation', 'Dental Care', 'Preventive & Natural Care',
  'Child & Family Health', 'Cardiology', 'Laboratory & Diagnostics', 'Other / Not Sure',
];

export default function Contact() {
  const [form, setForm] = useState({ name:'', phone:'', email:'', service:'', date:'', message:'' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim())  e.name    = 'Please enter your full name.';
    if (!form.phone.trim()) e.phone   = 'Please enter your phone number.';
    if (!form.service)      e.service = 'Please select a service.';
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    setSubmitted(true);
  };

  const set = (field) => (ev) => {
    setForm((f) => ({ ...f, [field]: ev.target.value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden min-h-[48vh] flex items-end">
        <img
          src="https://images.unsplash.com/photo-1530026405186-ed1f139313f2?w=1600&h=600&fit=crop&q=80"
          alt="Contact Demo Clinic"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/50 to-forest-900/10" />
        <div className="relative z-10 container-pad pb-14 pt-36">
          <span className="eyebrow text-gold-300 mb-5 block">Contact & Appointments</span>
          <h1 className="font-display text-5xl md:text-6xl text-cream-100 font-light leading-tight max-w-2xl">
            We're here<br />
            <em className="text-gradient-gold not-italic">to help you.</em>
          </h1>
        </div>
      </section>

      {/* FORM + INFO */}
      <section className="section-pad bg-cream">
        <div className="container-pad">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* FORM */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="bg-white border border-cream-300 p-12 flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-green-100 flex items-center justify-center mb-6">
                    <CheckCircle2 size={32} className="text-green-600" />
                  </div>
                  <h2 className="font-display text-3xl text-forest-900 font-light mb-3">Request Received</h2>
                  <p className="text-forest-600/80 text-sm max-w-sm leading-relaxed">
                    Thank you, <strong>{form.name}</strong>. Our reception team will contact you at <strong>{form.phone}</strong> within one business day to confirm your appointment.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name:'', phone:'', email:'', service:'', date:'', message:'' }); }}
                    className="btn-outline-forest text-sm mt-8"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <div className="bg-white border border-cream-300 p-8 lg:p-10">
                  <h2 className="font-serif text-2xl text-forest-900 mb-7">Request an Appointment</h2>
                  <form onSubmit={handleSubmit} noValidate>
                    <div className="grid sm:grid-cols-2 gap-5 mb-5">
                      {/* Name */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-forest-700 mb-2">
                          Full Name <span className="text-gold-500">*</span>
                        </label>
                        <input type="text" placeholder="Grace Mukamana" value={form.name} onChange={set('name')}
                          className={`field ${errors.name ? 'border-red-300 focus:border-red-400' : ''}`} />
                        {errors.name && <p className="text-xs text-red-500 mt-1.5">{errors.name}</p>}
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-forest-700 mb-2">
                          Phone Number <span className="text-gold-500">*</span>
                        </label>
                        <input type="tel" placeholder="+250 788 000 000" value={form.phone} onChange={set('phone')}
                          className={`field ${errors.phone ? 'border-red-300 focus:border-red-400' : ''}`} />
                        {errors.phone && <p className="text-xs text-red-500 mt-1.5">{errors.phone}</p>}
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-forest-700 mb-2">Email (optional)</label>
                        <input type="email" placeholder="your@email.com" value={form.email} onChange={set('email')} className="field" />
                      </div>

                      {/* Service */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-forest-700 mb-2">
                          Service / Reason <span className="text-gold-500">*</span>
                        </label>
                        <select value={form.service} onChange={set('service')}
                          className={`field ${errors.service ? 'border-red-300' : ''}`}>
                          <option value="">Select a service...</option>
                          {serviceOptions.map((s) => <option key={s}>{s}</option>)}
                        </select>
                        {errors.service && <p className="text-xs text-red-500 mt-1.5">{errors.service}</p>}
                      </div>

                      {/* Date */}
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-forest-700 mb-2">Preferred Date (optional)</label>
                        <input type="date" min={new Date().toISOString().split('T')[0]} value={form.date} onChange={set('date')} className="field" />
                      </div>

                      {/* Message */}
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-forest-700 mb-2">Additional Notes (optional)</label>
                        <textarea rows={4} placeholder="Describe your symptoms or any information that may help us prepare..." value={form.message} onChange={set('message')} className="field resize-none" />
                      </div>
                    </div>

                    <button type="submit" className="btn-forest w-full justify-center py-4 text-sm">
                      Submit Appointment Request
                    </button>
                    <p className="text-xs text-forest-400 text-center mt-3">
                      We will contact you to confirm. Fields marked <span className="text-gold-500">*</span> are required.
                    </p>
                  </form>
                </div>
              )}
            </div>

            {/* SIDEBAR */}
            <aside className="space-y-5">
              <div className="bg-white border border-cream-300 p-6">
                <h3 className="font-serif text-lg text-forest-900 mb-5">Contact Information</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <MapPin size={14} className="text-gold-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-forest-700">{clinicInfo.address}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone size={14} className="text-gold-500 flex-shrink-0" />
                    <a href={`tel:${clinicInfo.phone}`} className="text-sm text-forest-700 hover:text-gold-600 transition-colors">{clinicInfo.phone}</a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail size={14} className="text-gold-500 flex-shrink-0" />
                    <a href={`mailto:${clinicInfo.email}`} className="text-sm text-forest-700 hover:text-gold-600 transition-colors break-all">{clinicInfo.email}</a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock size={14} className="text-gold-500 mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-forest-700">
                      <div>Mon – Sat: 7:30am – 6:00pm</div>
                      <div>Sunday: 9:00am – 1:00pm</div>
                    </div>
                  </li>
                </ul>
              </div>

              {/* WhatsApp */}
              <a
                href={`https://wa.me/${clinicInfo.whatsapp}?text=Hello%20Demo%20Clinic%2C%20I%20would%20like%20to%20book%20an%20appointment.`}
                target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-4 bg-white border border-cream-300 p-5 hover:border-green-300 transition-colors group"
              >
                <div className="w-10 h-10 bg-green-500 group-hover:bg-green-600 flex items-center justify-center flex-shrink-0 transition-colors">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </div>
                <div>
                  <div className="font-medium text-forest-900 text-sm">Message on WhatsApp</div>
                  <div className="text-xs text-forest-500">Fastest way to reach us</div>
                </div>
              </a>

              {/* Map placeholder */}
              <div className="bg-white border border-cream-300 overflow-hidden">
                <div className="h-36 bg-forest-50 flex items-center justify-center border-b border-cream-300 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20">
                    <svg viewBox="0 0 400 200" className="w-full h-full"><path d="M50,100 Q100,50 150,100 T250,100 T350,100" stroke="#0B2419" strokeWidth="2" fill="none"/><path d="M0,120 Q80,80 160,120 T320,120 T400,120" stroke="#0B2419" strokeWidth="1" fill="none" opacity="0.5"/></svg>
                  </div>
                  <div className="text-center relative z-10">
                    <MapPin size={28} className="text-gold-500 mx-auto mb-2" />
                    <p className="text-sm text-forest-900 font-medium">KG 14 Ave, Kiyovu</p>
                    <p className="text-xs text-forest-500">Kigali, Rwanda</p>
                  </div>
                </div>
                <a
                  href="https://maps.google.com/?q=Kiyovu,Kigali,Rwanda"
                  target="_blank" rel="noopener noreferrer"
                  className="block py-3 text-center text-xs font-medium uppercase tracking-wide text-gold-600 hover:bg-cream-50 transition-colors"
                >
                  Open in Google Maps →
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
