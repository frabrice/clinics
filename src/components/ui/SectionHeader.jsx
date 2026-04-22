export default function SectionHeader({ eyebrow, title, subtitle, center = false, light = false }) {
  return (
    <div className={`mb-12 ${center ? 'text-center' : ''}`}>
      {eyebrow && (
        <span className={`eyebrow mb-3 ${light ? 'text-gold-300' : 'text-gold-500'}`}>
          <span className={`inline-block w-6 h-px ${light ? 'bg-gold-400' : 'bg-gold-400'} mr-2 align-middle`} />
          {eyebrow}
        </span>
      )}
      <h2 className={`font-serif text-3xl md:text-4xl leading-tight mt-2 mb-4 ${
        light ? 'text-cream-100' : 'text-forest-900'
      }`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base leading-relaxed max-w-2xl ${
          center ? 'mx-auto' : ''
        } ${light ? 'text-cream-200/70' : 'text-forest-600/80'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
