const guides = [
  'The GEO Prompt',
  'Mastering the Claude Library',
  'Build an Autonomous CTO',
  'Automate Grunt Work',
  'Using Claude Agent SDK',
  'Using Claude Code',
  'How to Build AI Agents',
  'Personal Designer',
]

export default function MarqueeSection() {
  return (
    <section
      className="mb-16 overflow-hidden py-4 border-y -mx-5 md:-mx-16 relative"
      style={{
        borderColor: 'rgba(27, 92, 251, 0.1)',
        backgroundColor: 'rgba(17, 17, 17, 0.4)',
      }}
    >
      {/* Fade edges gradient overlay with dark theme background #0a0a0a */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(to right, #0a0a0a 0%, transparent 15%, transparent 85%, #0a0a0a 100%)',
        }}
      />
      <div className="animate-marquee items-center pr-8">
        {/* Sequence 1 */}
        {guides.map((guide, i) => (
          <div key={`seq1-${i}`} className="flex items-center gap-8">
            <span
              className="marquee-item text-base font-semibold italic"
              style={{ color: '#ffffff', fontFamily: 'var(--font-playfair)' }}
            >
              {guide}
            </span>
            <span
              className="material-symbols-outlined flex-shrink-0"
              style={{ color: '#195cfb', opacity: 0.5, fontSize: '14px' }}
            >
              temp_preferences_custom
            </span>
          </div>
        ))}
        {/* Sequence 2 (Duplicate for infinite scroll) */}
        {guides.map((guide, i) => (
          <div key={`seq2-${i}`} className="flex items-center gap-8">
            <span
              className="marquee-item text-base font-semibold italic"
              style={{ color: '#ffffff', fontFamily: 'var(--font-playfair)' }}
            >
              {guide}
            </span>
            <span
              className="material-symbols-outlined flex-shrink-0"
              style={{ color: '#195cfb', opacity: 0.5, fontSize: '14px' }}
            >
              temp_preferences_custom
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
