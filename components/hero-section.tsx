'use client'

export default function HeroSection() {
  return (
    <section className="relative flex flex-col items-center text-center  pb-6 max-w-3xl mx-auto">
      {/* Floating sparkle decorations */}
      {/* <span
        className="sparkle animate-float-custom"
        style={{ top: '20px', left: '-100px', animationDelay: '0s', fontSize: '22px', color: '#1b5cfb' }}
      >
        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
          temp_preferences_custom
        </span>
      </span>
      <span
        className="sparkle animate-float-custom"
        style={{ top: '60px', right: '-80px', animationDelay: '2.2s', fontSize: '16px', opacity: 0.5, color: '#1b5cfb' }}
      >
        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
          temp_preferences_custom
        </span>
      </span>
      <span
        className="sparkle animate-float-custom"
        style={{ bottom: '20px', left: '-60px', animationDelay: '1.1s', fontSize: '14px', opacity: 0.4, color: '#1b5cfb' }}
      >
        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
          temp_preferences_custom
        </span>
      </span> */}

      {/* Label pill */}
      <div
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-bold uppercase tracking-[0.15em] mb-7"
        style={{
          borderColor: '#1b5cfb',
          color: '#1b5cfb',
          backgroundColor: 'rgba(0, 0, 0, 0.07)',
          fontFamily: 'poppins, sans-serif',
        }}
      >
        How-To Guides
      </div>

      {/* Main headline */}
      <h1
        className="font-black mb-5 leading-none"
        style={{
          fontFamily: 'poppins, sans-serif',
          fontSize: 'clamp(2.6rem, 7vw, 5rem)',
          color: '#ffffff',
          letterSpacing: '-0.03em',
        }}
      >
        Learn what I teach on{' '}
        <span
          className="font-black italic"
          style={{
            fontFamily: 'var(--font-playfair)',
            background: 'linear-gradient(90deg, #195cfb 0%, #9713fa 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontSize: '1.12em',
            letterSpacing: '-0.01em',
          }}
        >
          TikTok.
        </span>
      </h1>

      {/* Subtitle */}
      <p
        className="text-md max-w-md mb-5 leading-relaxed"
        style={{ color: '#a1a1a1', fontFamily: 'poppins, sans-serif' }}
      >
        Step-by-step guides from my TikTok Videos — follow along at your own pace, as many times as you need.
      </p>

      {/* Pricing note */}
      <p className="italic text-sm mb-8" style={{ color: '#a1a1a1', fontFamily: 'poppins, sans-serif' }}>
        Subscribe for{' '}
        <span className="font-bold" style={{ color: '#ffffff' }}>
          $5.99/mo
        </span>{' '}
        to unlock every guide, including new ones published daily.
      </p>

      {/* CTA Button */}
      <button
        className="px-9 py-4 rounded-[var(--radius-full)] font-bold text-white text-base hover:opacity-95 transition-all duration-300 hover:-translate-y-1 active:scale-95 cursor-pointer"
        style={{
          backgroundColor: '#1b5cfb',
          boxShadow: '0 8px 32px rgba(27, 92, 251, 0.25), 0 2px 8px rgba(109, 59, 242, 0.15)',
          fontFamily: 'poppins, sans-serif',
        }}
      >
        Subscribe — $5.99/mo
      </button>

      {/* Sub-label */}
      {/* <p className="text-xs mt-4" style={{ color: 'rgba(161, 161, 161, 0.5)' }}>
        Cancel anytime · New guides added daily
      </p> */}
    </section>
  )
}
