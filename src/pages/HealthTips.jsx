import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, User, ArrowRight } from 'lucide-react';
import { healthTips } from '../data/mock';

const categories = ['All', 'Cardiology', 'Child Health', 'General Health', 'Natural Wellness', 'Dental', 'Preventive Care'];

/* ─── ARTICLE DETAIL ────────────────────────────────────────────────────── */
function ArticleDetail({ tip }) {
  const related = healthTips.filter((t) => t.id !== tip.id).slice(0, 2);
  const paragraphs = tip.content.split('\n\n');

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[50vh] flex items-end">
        <img src={tip.image} alt={tip.title} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/50 to-forest-900/10" />
        <div className="relative z-10 container-pad pb-12 pt-36">
          <Link to="/health-tips" className="inline-flex items-center gap-2 text-xs text-gold-300 hover:text-gold-200 mb-6 uppercase tracking-wide transition-colors">
            <ArrowLeft size={14} /> Back to Health Tips
          </Link>
          <span className="pill bg-gold-400/90 text-forest-900 mb-4 block w-fit">{tip.category}</span>
          <h1 className="font-display text-4xl md:text-5xl text-cream-100 font-light leading-tight max-w-3xl">{tip.title}</h1>
        </div>
      </section>

      <section className="section-pad bg-cream">
        <div className="container-pad">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Article */}
            <article className="lg:col-span-2">
              <div className="flex flex-wrap items-center gap-5 text-xs text-forest-500 mb-8 pb-6 border-b border-cream-300">
                <span className="flex items-center gap-1.5"><User size={12} className="text-gold-400" /> {tip.author}</span>
                <span className="flex items-center gap-1.5"><Clock size={12} className="text-gold-400" /> {tip.readTime}</span>
                <span>{tip.date}</span>
              </div>

              <div className="space-y-4 text-forest-700/80 text-base leading-relaxed">
                {paragraphs.map((para, i) => {
                  const formatted = para.split(/(\*\*[^*]+\*\*)/).map((part, j) =>
                    part.startsWith('**') && part.endsWith('**')
                      ? <strong key={j} className="text-forest-900 font-semibold">{part.replace(/\*\*/g, '')}</strong>
                      : part
                  );
                  if (para.startsWith('**') && para.trim().endsWith('**') && !para.trim().includes('\n')) {
                    return <h3 key={i} className="font-serif text-xl text-forest-900 pt-4">{para.replace(/\*\*/g, '')}</h3>;
                  }
                  return <p key={i}>{formatted}</p>;
                })}
              </div>

              <div className="mt-12 p-7 bg-forest-800 border border-forest-700">
                <p className="text-gold-300 text-sm font-medium mb-2">Have a question about this topic?</p>
                <p className="text-cream-200/70 text-sm mb-5">Our doctors are available for consultations Mon–Sat. Book a consultation today.</p>
                <Link to="/contact" className="btn-gold text-sm py-2.5">Book a Consultation</Link>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="space-y-6">
              <div className="bg-white border border-cream-300 p-6">
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-forest-500 mb-3">Written by</div>
                <p className="font-serif text-forest-900 text-lg">{tip.author}</p>
                <p className="text-xs text-forest-500 mt-1">Demo Clinic, Kigali</p>
              </div>

              <div className="bg-white border border-cream-300 p-6">
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-forest-500 mb-5">Related Articles</div>
                <div className="space-y-5">
                  {related.map((r) => (
                    <Link key={r.id} to={`/health-tips/${r.id}`} className="flex gap-3 group">
                      <div className="img-zoom w-14 h-14 flex-shrink-0 overflow-hidden">
                        <img src={r.image} alt={r.title} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-sm text-forest-900 font-medium group-hover:text-gold-600 transition-colors leading-snug line-clamp-2">{r.title}</p>
                        <p className="text-xs text-forest-400 mt-1">{r.readTime}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="bg-forest-800 border border-forest-700 p-6">
                <h3 className="font-serif text-cream-100 text-lg mb-2">Stay Informed</h3>
                <p className="text-cream-200/60 text-sm mb-5">Get health tips from our doctors directly in your inbox.</p>
                <Link to="/contact" className="btn-outline-gold text-sm py-2.5 w-full justify-center">Subscribe</Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

/* ─── ARTICLE LIST ──────────────────────────────────────────────────────── */
function ArticleList() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? healthTips : healthTips.filter((t) => t.category === active);
  const [featured, ...rest] = filtered;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[50vh] flex items-end">
        <img
          src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1600&h=700&fit=crop&q=80"
          alt="Health Tips"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/50 to-forest-900/10" />
        <div className="relative z-10 container-pad pb-16 pt-40">
          <span className="eyebrow text-gold-300 mb-5 block">Health Education</span>
          <h1 className="font-display text-5xl md:text-6xl text-cream-100 font-light leading-tight max-w-2xl">
            Insights from<br />
            <em className="text-gradient-gold not-italic">our doctors.</em>
          </h1>
        </div>
      </section>

      <section className="section-pad bg-cream">
        <div className="container-pad">
          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-10 pb-8 border-b border-cream-300">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] transition-colors border ${
                  active === cat
                    ? 'bg-forest-800 text-cream-100 border-forest-800'
                    : 'bg-white text-forest-600 border-cream-300 hover:border-forest-400 hover:text-forest-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Featured */}
          {featured && (
            <Link to={`/health-tips/${featured.id}`} className="block mb-8 group">
              <div className="grid md:grid-cols-2 border border-cream-300 overflow-hidden bg-white">
                <div className="img-zoom relative overflow-hidden h-64 md:h-auto">
                  <img src={featured.image} alt={featured.title} className="w-full h-full object-cover" />
                  <span className="absolute top-4 left-4 pill bg-gold-400 text-forest-900 text-[10px]">Featured</span>
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <span className="eyebrow text-gold-500 mb-3">{featured.category}</span>
                  <h2 className="font-serif text-2xl text-forest-900 leading-snug mb-3 group-hover:text-forest-700 transition-colors">{featured.title}</h2>
                  <p className="text-forest-600/80 text-sm leading-relaxed mb-5 line-clamp-3">{featured.summary}</p>
                  <div className="flex items-center gap-4 text-xs text-forest-400 pt-4 border-t border-cream-300">
                    <span>{featured.author}</span>
                    <span>·</span>
                    <span>{featured.readTime}</span>
                    <span>·</span>
                    <span>{featured.date}</span>
                  </div>
                </div>
              </div>
            </Link>
          )}

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border border-cream-300">
            {rest.map((tip, i) => (
              <Link
                key={tip.id}
                to={`/health-tips/${tip.id}`}
                className={`group flex flex-col bg-white border-b border-r border-cream-300 hover:bg-cream-50 transition-colors ${
                  i % 3 === 2 ? 'border-r-0' : ''
                }`}
              >
                <div className="img-zoom overflow-hidden h-44 relative">
                  <img src={tip.image} alt={tip.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 pill bg-forest-800/90 text-gold-300 text-[10px]">{tip.category}</span>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <p className="text-xs text-forest-400 mb-2">{tip.date} · {tip.readTime}</p>
                  <h3 className="font-serif text-forest-900 text-base leading-snug mb-2 group-hover:text-forest-700 transition-colors flex-1">{tip.title}</h3>
                  <p className="text-xs text-forest-600/70 line-clamp-2">{tip.summary}</p>
                  <div className="flex items-center gap-1 text-xs text-gold-500 font-medium mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    Read article <ArrowRight size={12} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default function HealthTips() {
  const { id } = useParams();
  if (id) {
    const tip = healthTips.find((t) => t.id === parseInt(id, 10));
    if (!tip) return <div className="pt-40 text-center text-forest-400">Article not found.</div>;
    return <ArticleDetail tip={tip} />;
  }
  return <ArticleList />;
}
